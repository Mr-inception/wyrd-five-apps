import { renderDesign } from "./screens/design.js";

const app = document.getElementById("app");
const routes = { "/design-system": renderDesign };

function route() {
  const path = location.hash.slice(1) || "/design-system";
  (routes[path] || renderDesign)(app);
}

window.addEventListener("hashchange", route);
route();