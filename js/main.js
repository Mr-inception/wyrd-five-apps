import { APPS, ROLES } from "./data.js";
import { renderDesign } from "./screens/design.js";
import { renderHome } from "./screens/home.js";
import { renderClients } from "./screens/client.js";
import { renderApp } from "./screens/apps.js";

const $ = (id) => document.getElementById(id);

function load(key) { try { return localStorage.getItem(key); } catch { return null; } }
function save(key, value) { try { localStorage.setItem(key, value); } catch { /* storage unavailable */ } }

let roleKey = load("role");
if (!ROLES.some((r) => r.key === roleKey)) roleKey = "everyone";

const role = () => ROLES.find((r) => r.key === roleKey);
const allowedApps = () => APPS.filter((a) => role().apps.includes(a.key));

// App shell: built once, so the role selector keeps focus when it changes
$("app").innerHTML = `
  <div class="shell">
    <aside class="sidebar">
      <a class="brand" href="#/home">Wyrd Workspace</a>
      <div class="field">
        <label for="role">Viewing as</label>
        <select id="role" class="input">
          ${ROLES.map((r) => `<option value="${r.key}">${r.name}</option>`).join("")}
        </select>
        <span class="hint" id="role-hint"></span>
      </div>
      <nav class="nav" id="nav" aria-label="Main"></nav>
    </aside>
    <div id="view"></div>
  </div>`;
$("role").value = roleKey;

function renderNav(path) {
  const link = (href, label) =>
    `<a class="nav-link" href="#${href}" ${path === href || path.startsWith(href + "/") ? 'aria-current="page"' : ""}>${label}</a>`;
  $("nav").innerHTML =
    link("/home", "Home") +
    `<p class="nav-label">Apps</p>` +
    allowedApps().map((a) => link("/" + a.key, a.name)).join("") +
    `<p class="nav-label">System</p>` +
    link("/design-system", "Design system");
  $("role-hint").textContent = `Showing ${allowedApps().length} of ${APPS.length} apps`;
}

function renderPlaceholder(view, title) {
  view.innerHTML = `
    <main class="page stack">
      <h1>${title}</h1>
      <div class="empty">
        <h3>${title} comes next</h3>
        <p>Navigation and roles work. The content is added in the next steps.</p>
      </div>
    </main>`;
}

function renderBlocked(view, appDef) {
  view.innerHTML = `
    <main class="page stack">
      <h1>${appDef.name}</h1>
      <div class="alert alert--info">${role().name} does not use ${appDef.name}. Switch "Viewing as" to see it.</div>
      <a class="btn btn--primary" href="#/home">Back to Home</a>
    </main>`;
}

function route() {
  const path = location.hash.slice(1) || "/home";
  const key = path.split("/")[1];
  const view = $("view");
  const appDef = APPS.find((a) => a.key === key);
  renderNav(path);

  if (key === "design-system") return renderDesign(view);
  if (appDef && !role().apps.includes(key)) return renderBlocked(view, appDef);
    if (key === "clients") return renderClients(view, path.split("/")[2], role().apps);
    if (appDef) return renderApp(view, key);
    return renderHome(view, role().apps);
}

$("role").addEventListener("change", (e) => {
  roleKey = e.target.value;
  save("role", roleKey);
  route();
});
window.addEventListener("hashchange", route);
route();