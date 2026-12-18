import { APPS, CLIENTS, JOBS, INVOICES, DEALS, HIRING, MESSAGES, LAST_SAID } from "../data.js";

const STATUS = { in_progress: "In progress", client_review: "Client review", blocked: "Blocked" };
const last = (id) => MESSAGES.find((m) => m.client === id);
const isOwed = (id) => last(id)?.from === "client";

function itemsFor(id, allowed) {
  const sections = [
    { key: "projects", title: "Projects", items: JOBS.filter((j) => j.client === id).map((j) => ({ title: j.title, detail: `${j.id} · ${STATUS[j.status]} · ${j.owner}`, dueIn: j.dueIn, waitingOn: j.waitingOn })) },
    { key: "finance", title: "Finance", items: INVOICES.filter((i) => i.client === id).map((i) => ({ title: `${i.id} · ${i.amount}`, detail: i.status, dueIn: i.dueIn, waitingOn: i.waitingOn })) },
    { key: "sales", title: "Sales", items: DEALS.filter((d) => d.client === id).map((d) => ({ title: d.name, detail: `${d.stage} · ${d.value}`, dueIn: d.dueIn, waitingOn: d.waitingOn })) },
    { key: "hiring", title: "Hiring", items: HIRING.filter((h) => h.forClient === id).map((h) => ({ title: `${h.role}: ${h.candidate}`, detail: h.stage, dueIn: h.dueIn, waitingOn: h.waitingOn })) },
  ];
  return sections.filter((s) => allowed.includes(s.key));
}

function totals(id, allowed) {
  const all = itemsFor(id, allowed).flatMap((s) => s.items);
  return {
    us: all.filter((i) => i.waitingOn === "us").length + (isOwed(id) ? 1 : 0),
    client: all.filter((i) => i.waitingOn === "client").length,
  };
}

const waitTag = (w) => w === "us"
  ? '<span class="tag tag--us">Waiting on us</span>'
  : '<span class="tag tag--client">Waiting on client</span>';

function dueTag(d) {
  if (d < 0) return `<span class="tag tag--danger">${-d}d late</span>`;
  if (d === 0) return '<span class="tag tag--warn">Today</span>';
  return `<span class="tag">In ${d}d</span>`;
}

function renderList(view, allowed) {
  const rows = CLIENTS.map((c) => {
    const t = totals(c.id, allowed);
    const said = LAST_SAID.find((m) => m.client === c.id);
    const short = said.text.length > 80 ? said.text.slice(0, 80) + "…" : said.text;
    return `<tr>
      <td><a href="#/clients/${c.id}">${c.name}</a><br><span class="hint">${c.contact}</span></td>
      <td>${short}<br><span class="hint">${said.at}</span></td>
      <td><span class="tag tag--us">${t.us} on us</span> <span class="tag tag--client">${t.client} on client</span></td>
      <td><a class="btn btn--primary" href="#/clients/${c.id}">Call prep</a></td>
    </tr>`;
  }).join("");
  view.innerHTML = `
    <main class="page stack">
      <h1>Clients</h1>
      <p class="muted">Pick a client to get ready for a call.</p>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>Client</th><th>Last said</th><th>Open</th><th></th></tr></thead>
        <tbody>${rows}</tbody></table></div>
    </main>`;
}

function renderCall(view, c, allowed) {
  const said = LAST_SAID.find((m) => m.client === c.id);
  const ours = last(c.id);
  const owed = isOwed(c.id);
  const t = totals(c.id, allowed);
  const sections = itemsFor(c.id, allowed);
  const hidden = APPS.filter((a) => ["projects", "finance", "sales", "hiring"].includes(a.key) && !allowed.includes(a.key)).map((a) => a.name);
  const first = c.contact.split(" ")[0];

  const status = owed
    ? `<div class="alert alert--warn">We owe ${first} a reply. Their last message is still unanswered.</div>`
    : `<div class="alert alert--info">We replied (${ours.at}). Now waiting on ${first}.</div>`;

  const blocks = sections.map((s) => {
    const body = s.items.length
      ? `<div class="table-wrap"><table class="table">
          <thead><tr><th>What</th><th>Waiting on</th><th>When</th></tr></thead>
          <tbody>${[...s.items].sort((a, b) => a.dueIn - b.dueIn).map((i) => `
            <tr><td>${i.title}<br><span class="hint">${i.detail}</span></td><td>${waitTag(i.waitingOn)}</td><td>${dueTag(i.dueIn)}</td></tr>`).join("")}
          </tbody></table></div>`
      : `<p class="muted">Nothing open for ${c.name}.</p>`;
    return `<section class="stack"><h2>${s.title}</h2>${body}</section>`;
  }).join("");

  view.innerHTML = `
    <main class="page stack">
      <header>
        <p class="crumbs muted"><a href="#/clients">Clients</a> / Before the call</p>
        <h1>${c.name}</h1>
        <p class="muted">Call with ${c.contact}, ${c.contactRole}</p>
      </header>

      <div class="call-top">
        <div class="card said">
          <p class="card__title">Last thing ${first} said · ${said.at}</p>
          <blockquote>${said.text}</blockquote>
          ${status}
        </div>
        <div class="stats">
          <div class="card stat stat--us"><p class="card__title">Waiting on us</p><h2>${t.us}</h2></div>
          <div class="card stat stat--client"><p class="card__title">Waiting on client</p><h2>${t.client}</h2></div>
        </div>
      </div>

      ${blocks}
      ${hidden.length ? `<p class="hint">Not shown for this role: ${hidden.join(", ")}.</p>` : ""}
    </main>`;
}

export function renderClients(view, id, allowed) {
  const c = CLIENTS.find((x) => x.id === id);
  return c ? renderCall(view, c, allowed) : renderList(view, allowed);
}