import { APPS, CLIENTS, JOBS, INVOICES, DEALS, HIRING, MESSAGES, TODAY } from "../data.js";

const STATUS = { in_progress: "In progress", client_review: "Client review", blocked: "Blocked" };
const client = (id) => CLIENTS.find((c) => c.id === id);
const appName = (key) => APPS.find((a) => a.key === key).name;

function collect() {
  return [
    ...JOBS.map((j) => ({ app: "projects", title: j.title, detail: `${client(j.client).name} · ${STATUS[j.status]} · ${j.owner}`, dueIn: j.dueIn, waitingOn: j.waitingOn, href: "#/projects" })),
    ...MESSAGES.map((m) => {
      const c = client(m.client);
      return {
        app: "clients",
        title: m.from === "client" ? `Reply to ${c.contact}` : `Waiting for ${c.contact} to reply`,
        detail: `${c.name} · last message ${m.at}`,
        dueIn: -m.sentDaysAgo,
        since: true,
        waitingOn: m.from === "client" ? "us" : "client",
        href: `#/clients/${m.client}`,
      };
    }),
    ...INVOICES.map((i) => ({ app: "finance", title: `${i.id} · ${i.amount}`, detail: `${client(i.client).name} · ${i.status}`, dueIn: i.dueIn, waitingOn: i.waitingOn, href: "#/finance" })),
    ...DEALS.map((d) => ({ app: "sales", title: d.name, detail: `${client(d.client).name} · ${d.stage} · ${d.value}`, dueIn: d.dueIn, waitingOn: d.waitingOn, href: "#/sales" })),
    ...HIRING.map((h) => ({ app: "hiring", title: `${h.role}: ${h.candidate}`, detail: h.stage, dueIn: h.dueIn, waitingOn: h.waitingOn, href: "#/hiring" })),
  ];
}

function dueTag(d, since) {
  if (d < 0) return `<span class="tag tag--danger">${-d}d ${since ? "waiting" : "late"}</span>`;
  if (d === 0) return `<span class="tag tag--warn">Today</span>`;
  return `<span class="tag">In ${d}d</span>`;
}

const row = (i) => `
  <tr>
    <td><a href="${i.href}">${i.title}</a><br><span class="hint">${i.detail}</span></td>
    <td>${appName(i.app)}</td>
    <td>${dueTag(i.dueIn,i.since)}</td>
  </tr>`;

function group(title, tagClass, list, emptyText) {
  const body = list.length
    ? `<div class="table-wrap"><table class="table">
         <thead><tr><th>What</th><th>App</th><th>When</th></tr></thead>
         <tbody>${list.map(row).join("")}</tbody></table></div>`
    : `<div class="empty"><h3>${emptyText}</h3><p>You are clear for today.</p></div>`;
  return `<section class="stack">
    <h2>${title} <span class="tag ${tagClass}">${list.length}</span></h2>${body}</section>`;
}

export function renderHome(view, allowed) {
  const items = collect()
    .filter((i) => allowed.includes(i.app) && i.dueIn <= 0)
    .sort((a, b) => a.dueIn - b.dueIn);
  const us = items.filter((i) => i.waitingOn === "us");
  const them = items.filter((i) => i.waitingOn === "client");
  const date = new Date(TODAY).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

  const cards = APPS.filter((a) => allowed.includes(a.key)).map((a) => {
    const mine = items.filter((i) => i.app === a.key);
    const waiting = mine.filter((i) => i.waitingOn === "client").length;
    return `<a class="card card--link" href="#/${a.key}">
      <p class="card__title">${a.name}</p><h2>${mine.length}</h2>
      <span class="hint">${waiting} waiting on client</span></a>`;
  }).join("");

  view.innerHTML = `
    <main class="page stack">
      <header class="stack">
        <h1>Home</h1>
        <p class="muted">${date} · ${items.length} things need attention</p>
      </header>
      <div class="cards">${cards}</div>
      ${group("Waiting on us", "tag--us", us, "Nothing waiting on us")}
      ${group("Waiting on client", "tag--client", them, "Nothing waiting on clients")}
    </main>`;
}