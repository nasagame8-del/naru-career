// remark-generated tables are flat (one header row, no merged cells).
// Keep the actual table/headers in the DOM so mobile does not duplicate cell content.
const plain = (html: string) => html.replace(/<[^>]*>/g, "").trim();

export function formatArticleTables(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (table, contents: string) => {
    const head = contents.match(/<thead>\s*<tr>([\s\S]*?)<\/tr>\s*<\/thead>/);
    const body = contents.match(/<tbody>([\s\S]*?)<\/tbody>/);
    const headers = head ? [...head[1].matchAll(/<th([^>]*)>([\s\S]*?)<\/th>/g)] : [];
    const rows = body ? [...body[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)] : [];
    const cells = rows.map((row) => [...row[1].matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)]);
    const textHeavy = cells.flatMap((row) => row.slice(1)).filter(([, , cell]) => plain(cell).length >= 15).length >= 2;
    const stackable = Boolean(head && body && headers.length >= 3 && headers.length <= 4 &&
      cells.length && cells.every((row) => row.length === headers.length) &&
      headers.every(([, attrs, label]) => plain(label) && !/colspan|rowspan/i.test(attrs)) &&
      cells.every((row) => row.every(([, attrs]) => !/colspan|rowspan/i.test(attrs))) && textHeavy);

    if (!stackable) {
      const wide = headers.length >= 3;
      const attrs = wide ? 'class="table-scroll table-scroll--grid" role="region" aria-label="横にスクロールできる比較表" tabindex="0"' : 'class="table-scroll"';
      return `<div ${attrs}>${table}</div>`;
    }

    const columnHeaders = headers.map(([, attrs, label]) =>
      `<th${attrs} scope="col" role="columnheader">${label}</th>`).join("");
    const bodyRows = cells.map((row) => "<tr role=\"row\">" + row.map(([, attrs, cell], index) => {
      if (!index) return `<th${attrs} scope="row" role="rowheader">${cell}</th>`;
      // The heading HTML is rendered by remark; keep its encoded text, drop its tags.
      const label = plain(headers[index][2]);
      return `<td${attrs} role="cell"><span class="article-table-label" aria-hidden="true">${label}</span>${cell}</td>`;
    }).join("") + "</tr>").join("");
    return `<div class="table-scroll table-scroll--stack"><table class="article-table--stack" role="table"><thead role="rowgroup"><tr role="row">${columnHeaders}</tr></thead><tbody role="rowgroup">${bodyRows}</tbody></table></div>`;
  });
}
