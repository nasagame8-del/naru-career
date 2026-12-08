"""Check every article in an isolated Cloudflare preview against the built artifact."""
import hashlib
import os
import pathlib
import re
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from urllib.parse import parse_qs, urlsplit

class Article(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.canonical = []
        self.ids, self.fragments, self.images = set(), set(), set()
        self.h1 = self.bold = 0
        self.in_article = False
        self.feed(text)
        self.body = re.search(r'class="prose article-reading"[^>]*>(.*?)</article>', text, re.S)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'article':
            self.in_article = 'article-sheet' in a.get('class', '').split()
        if a.get('id'):
            self.ids.add(a['id'])
        if tag == 'a' and a.get('href', '').startswith('#') and len(a['href']) > 1:
            self.fragments.add(a['href'][1:])
        if tag == 'h1':
            self.h1 += 1
        if tag == 'strong' and self.in_article:
            self.bold += 1
        if tag == 'link' and a.get('rel') == 'canonical':
            self.canonical.append(a.get('href'))
        if tag == 'img' and self.in_article:
            u = urlsplit(a.get('src', ''))
            if u.path == '/_next/image':
                u = urlsplit(parse_qs(u.query).get('url', [''])[0])
            if not u.netloc and re.fullmatch(r'/images/[A-Za-z0-9/_\-.]+', u.path):
                assert '..' not in u.path.split('/')
                self.images.add(u.path)

    def handle_endtag(self, tag):
        if tag == 'article':
            self.in_article = False

def fetch(url, headers=False, propagation_attempts=1):
    for attempt in range(propagation_attempts):
        try:
            return subprocess.check_output(['curl', '--silent', '--show-error', '--suppress-connect-headers',
                '--fail', '--retry', '2', '--max-time', '20', str(url), *(['-i'] if headers else [])])
        except subprocess.CalledProcessError as exc:
            if exc.returncode != 22 or attempt + 1 == propagation_attempts:
                raise
            time.sleep(5)


origin = sys.argv[1].rstrip('/')
production = 'https://naru-career.com'
assert re.fullmatch(r'https://naru-pr-\d+-preview\.broad-fuchsia\.workers\.dev', origin)
slugs = os.environ['EDITORIAL_SLUGS'].split()
assert 1 <= len(slugs) <= 10 and all(re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', s) for s in slugs)
verified_assets = set()
def check_asset(asset):
    assert fetch(origin + asset, propagation_attempts=6), 'Empty image ' + asset
    return asset

for slug in slugs:
    path = '/articles/' + slug
    raw = fetch(origin + path, headers=True, propagation_attempts=12).decode('utf-8')
    headers, _, html = raw.partition('\r\n\r\n')
    assert re.search(r'^x-robots-tag:.*noindex', headers, re.I | re.M), slug + ': missing noindex'
    before = Article(fetch(production + path).decode('utf-8'))
    actual = Article(html)
    expected = Article(pathlib.Path('.next/server/app/articles/' + slug + '.html').read_text())
    assert actual.canonical == [production + path] and actual.h1 == 1, slug + ': identity check failed'
    assert actual.body and expected.body and actual.body[1] == expected.body[1], slug + ': body from wrong build'
    assert actual.bold and not actual.fragments - actual.ids and 'width=device-width' in html, slug + ': markup check failed'
    assert before.images == expected.images == actual.images, slug + ': existing images changed'
    with ThreadPoolExecutor(max_workers=3) as pool:
        verified_assets.update(pool.map(check_asset, sorted(actual.images - verified_assets)))
    print(slug, 'body', hashlib.sha256(actual.body[1].encode()).hexdigest(), 'assets', len(actual.images), flush=True)
