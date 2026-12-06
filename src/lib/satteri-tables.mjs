/**
 * Markdown tables in articles, made to work on every screen size: a hast plugin for Sätteri, the Markdown
 * and MDX processor Astro uses, run at build time.
 *
 * - Each table goes in a <div class="table-wrap">. The wrap draws the rounded frame and scrolls sideways
 *   if a table is ever wider than the column, so the table itself can stay a real table that fills it.
 * - Tables with three or more columns get `data-stack`, and every body cell gets its column's heading as
 *   `data-label`. On phones the article CSS shows each row as a small card, the label above each value,
 *   instead of squeezing three or four columns into 300 pixels.
 * - Those tables also get explicit ARIA table roles: Safari drops a table's meaning for screen readers
 *   when CSS changes how its parts display, and the roles keep it.
 *
 * Components such as CompareTable are not Markdown tables, so this never touches them.
 */
const els = (node, tag) => (node?.children ?? []).filter((c) => c.type === 'element' && (!tag || c.tagName === tag));
const cells = (tr) => els(tr).filter((c) => c.tagName === 'td' || c.tagName === 'th');

export const tablesPlugin = {
  name: 'quantum-tables',
  element: {
    filter: ['table'],
    visit(table, ctx) {
      const headRow = els(els(table, 'thead')[0], 'tr')[0];
      const heads = headRow ? cells(headRow).map((c) => ctx.textContent(c).replace(/\s+/g, ' ').trim()) : [];
      if (heads.length >= 3) {
        ctx.setProperty(table, 'dataStack', '');
        ctx.setProperty(table, 'role', 'table');
        for (const group of [...els(table, 'thead'), ...els(table, 'tbody')]) {
          ctx.setProperty(group, 'role', 'rowgroup');
          for (const tr of els(group, 'tr')) {
            ctx.setProperty(tr, 'role', 'row');
            cells(tr).forEach((cell, i) => {
              if (group.tagName === 'thead') return ctx.setProperty(cell, 'role', 'columnheader');
              ctx.setProperty(cell, 'role', cell.tagName === 'th' ? 'rowheader' : 'cell');
              if (heads[i]) ctx.setProperty(cell, 'dataLabel', heads[i]);
            });
          }
        }
      }
      ctx.wrapNode(table, { type: 'element', tagName: 'div', properties: { className: ['table-wrap'] }, children: [] });
    },
  },
};
