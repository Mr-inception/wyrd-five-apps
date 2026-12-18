import { APPS, CLIENTS, JOBS, INVOICES, DEALS, HIRING } from "../data.js";

const STATUS = { in_progress: "In progress", client_review: "Client review", blocked: "Blocked" };
const clientName = (id) => CLIENTS.find((c) => c.id === id)?.name ?? "Internal";

const VIEWS = {
  projects: {
    intro: "Every job in production, oldest deadline first.",
    rows: () => JOBS.map((j) => ({ title: j.title, detail: `${j.id} · ${j.owner} · ${STATUS[j.status]}`, client: clientName(j.client), dueIn: j.dueIn, waitingOn: j.waitingOn })),
  },
  finance: {
    intro: "Invoices to send and chase.",
    rows: () => INVOICES.map((i) => ({ title: `${i.id} · ${i.amount}`, detail: i.status, client: clientName(i.client), dueIn: i.dueIn, waitingOn: i.waitingOn })),
  },
  sales: {
    intro: "Open deals and who has the next move.",
    rows: () => DEALS.map((d) => ({ title: d.name, detail: `${d.stage} · ${d.value}`, client: clientName(d.client), dueIn: d.dueIn, waitingOn: d.waitingOn })),
  },
  hiring: {
    intro: "Candidates and what each one needs from us.",
    rows: () => HIRING.map((h) => ({ title: `${h.role}: ${h.candidate}`, detail: h.stage, client: clientName(h.forClient), dueIn: h.dueIn, waitingOn: h.waitingOn })),
  },
};

const waitTag = (w) => w === "us"
  ? '<span class="tag tag--us">Waiting on us</span>'
  : '<span class="tag tag--client">Waiting on client</span>';

function dueTag(d) {
  if (d < 0) return `<span class="tag tag--danger">${-d}d late</span>`;
  if (d === 0) return '<span class="tag tag--warn">Today</span>';
  return `<span class="tag">In ${d}d</span>`;
}

export function renderApp(view, key) {
  const app = APPS.find((a) => a.key === key);
  const conf = VIEWS[key];
  const rows = conf.rows().sort((a, b) => a.dueIn - b.dueIn);
  const us = rows.filter((r) => r.waitingOn === "us").length;

  view.innerHTML = `
    <main class="page stack">
      <header class="stack">
        <h1>${app.name}</h1>
        <p class="muted">${conf.intro}</p>
        <div class="row">
          <span class="tag tag--us">${us} waiting on us</span>
          <span class="tag tag--client">${rows.length - us} waiting on client</span>
        </div>
      </header>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>What</th><th>Client</th><th>Waiting on</th><th>When</th></tr></thead>
        <tbody>${rows.map((r) => `
          <tr><td>${r.title}<br><span class="hint">${r.detail}</span></td>
          <td>${r.client}</td><td>${waitTag(r.waitingOn)}</td><td>${dueTag(r.dueIn)}</td></tr>`).join("")}
        </tbody></table></div>
    </main>`;
}