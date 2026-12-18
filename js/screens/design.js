const COLOURS = [
  ["Background", "--bg"], ["Surface", "--surface"], ["Surface 2", "--surface-2"], ["Border", "--border"],
  ["Text", "--text"], ["Text muted", "--text-muted"], ["Brand", "--brand"],
  ["OK", "--ok"], ["Warning", "--warn"], ["Danger", "--danger"], ["Info", "--info"],
];
const TYPE = [
  ["--fs-2xl", "40px", "Page title"], ["--fs-xl", "28px", "Section title"], ["--fs-lg", "20px", "Card title"],
  ["--fs-md", "16px", "Body text"], ["--fs-sm", "14px", "Tables and labels"], ["--fs-xs", "12px", "Captions and tags"],
];
const SPACE = [["--s-1", "4"], ["--s-2", "8"], ["--s-3", "12"], ["--s-4", "16"], ["--s-5", "24"], ["--s-6", "32"], ["--s-7", "48"]];

const section = (title, body) => `<section class="stack"><h2>${title}</h2>${body}</section>`;

export function renderDesign(el) {
  el.innerHTML = `
  <main class="page stack">
    <header class="stack">
      <h1>Design system</h1>
      <p class="muted">Every screen in this app is built only from the tokens and components on this page.</p>
    </header>

    ${section("Colours", `<div class="swatches">${COLOURS.map(([name, v]) => `
      <div class="swatch"><div class="swatch__chip" style="background:var(${v})"></div>
      <strong>${name}</strong><code>${v}</code></div>`).join("")}</div>`)}

    ${section("Type scale", `<div class="stack">${TYPE.map(([v, px, use]) => `
      <div class="row"><code style="width:90px">${v} · ${px}</code>
      <span style="font-size:var(${v})">${use}</span></div>`).join("")}</div>`)}

    ${section("Spacing", `<div class="stack">${SPACE.map(([v, px]) => `
      <div class="row"><code style="width:90px">${v} · ${px}px</code>
      <div class="space-bar" style="width:var(${v})"></div></div>`).join("")}</div>`)}

    ${section("Button", `<div class="row">
      <button class="btn btn--primary">Primary</button>
      <button class="btn">Secondary</button>
      <button class="btn btn--ghost">Ghost</button>
      <button class="btn" disabled>Disabled</button></div>`)}

    ${section("Input", `<div class="grid-2">
      <div class="field"><label for="d1">Client name</label><input id="d1" class="input" placeholder="Northwind Telecom"><span class="hint">Shown on invoices.</span></div>
      <div class="field field--error"><label for="d2">Email</label><input id="d2" class="input" value="riya@"><span class="hint">Enter a full email address.</span></div></div>`)}

    ${section("Status tag", `<div class="row">
      <span class="tag tag--client">Waiting on client</span>
      <span class="tag tag--us">Waiting on us</span>
      <span class="tag tag--ok">Paid</span>
      <span class="tag tag--warn">Due soon</span>
      <span class="tag tag--danger">Overdue</span>
      <span class="tag tag--info">New</span>
      <span class="tag">Draft</span></div>`)}

    ${section("Table row", `<div class="table-wrap"><table class="table">
      <thead><tr><th>Item</th><th>Owner</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>YouTube thumbnails x3</td><td>Riya Menon</td><td><span class="tag tag--us">Waiting on us</span></td></tr>
        <tr><td>Invoice 0412</td><td>Finance</td><td><span class="tag tag--danger">Overdue</span></td></tr>
      </tbody></table></div>`)}

    ${section("Card", `<div class="grid-2">
      <div class="card"><p class="card__title">Overdue invoices</p><h2>3</h2></div>
      <div class="card"><p class="card__title">Waiting on client</p><h2>5</h2></div></div>`)}

    ${section("Tabs", `<div class="tabs" role="tablist">
      <button class="tab" role="tab" aria-selected="true">Overview</button>
      <button class="tab" role="tab" aria-selected="false">Projects</button>
      <button class="tab" role="tab" aria-selected="false">Invoices</button></div>`)}

    ${section("Empty state", `<div class="empty"><h3>Nothing waiting on us</h3>
      <p>New requests from clients will show up here.</p><button class="btn btn--primary">Add a task</button></div>`)}

    ${section("Alert", `<div class="stack">
      <div class="alert alert--info">Info: the client call starts in 10 minutes.</div>
      <div class="alert alert--ok">Success: invoice marked as paid.</div>
      <div class="alert alert--warn">Warning: contract renewal is due this week.</div>
      <div class="alert alert--danger">Error: the invoice could not be sent.</div></div>`)}
  </main>`;

  el.querySelectorAll(".tabs").forEach((tabs) =>
    tabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".tab");
      if (!tab) return;
      tabs.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", t === tab));
    }));
}