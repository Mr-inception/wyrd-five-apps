export const APPS = [
  { key: "projects", name: "Projects" },
  { key: "clients", name: "Clients" },
  { key: "finance", name: "Finance" },
  { key: "hiring", name: "Hiring" },
  { key: "sales", name: "Sales" },
];

// Which apps each kind of person uses
export const ROLES = [
  { key: "everyone", name: "Everyone", apps: ["projects", "clients", "finance", "hiring", "sales"] },
  { key: "editor", name: "Editor", apps: ["projects", "clients"] },
  { key: "finance", name: "Finance lead", apps: ["finance", "clients"] },
  { key: "recruiter", name: "Recruiter", apps: ["hiring"] },
  { key: "sales", name: "Sales rep", apps: ["sales", "clients"] },
];