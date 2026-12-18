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

export const TODAY = "2026-12-18";

export const CLIENTS = [
  { id: "northwind", name: "Northwind Telecom", contact: "Aarav Mehta", contactRole: "Marketing head" },
  { id: "sunrise", name: "Sunrise Foods", contact: "Neha Kapoor", contactRole: "Brand manager" },
  { id: "kestrel", name: "Kestrel Motors", contact: "Dev Malhotra", contactRole: "Head of sales" },
];

// dueIn: days from today (negative = late). waitingOn: "us" or "client"
export const JOBS = [
  { id: "WRD-131", client: "northwind", title: "YouTube thumbnails x3", status: "in_progress", dueIn: -4, owner: "Riya Menon", waitingOn: "us" },
  { id: "WRD-142", client: "northwind", title: "5G launch film: final cut", status: "client_review", dueIn: -1, owner: "Mihir Kapoor", waitingOn: "client" },
  { id: "WRD-150", client: "northwind", title: "Launch FAQ video", status: "in_progress", dueIn: 3, owner: "Pranav Shah", waitingOn: "us" },
  { id: "WRD-104", client: "sunrise", title: "Instagram captions for Sunrise Oats reels", status: "in_progress", dueIn: -3, owner: "Mihir Kapoor", waitingOn: "us" },
  { id: "WRD-118", client: "sunrise", title: "Chai shoot location approval", status: "client_review", dueIn: 0, owner: "Riya Menon", waitingOn: "client" },
  { id: "WRD-127", client: "kestrel", title: "Showroom walkthrough reel", status: "blocked", dueIn: -2, owner: "Pranav Shah", waitingOn: "client" },
];

export const INVOICES = [
  { id: "INV-0412", client: "northwind", amount: "₹2,40,000", status: "Overdue", dueIn: -9, waitingOn: "client" },
  { id: "INV-0419", client: "sunrise", amount: "₹85,000", status: "Draft, not sent", dueIn: 0, waitingOn: "us" },
  { id: "INV-0405", client: "kestrel", amount: "₹1,20,000", status: "Overdue", dueIn: -2, waitingOn: "client" },
];

export const DEALS = [
  { id: "D-21", client: "northwind", name: "2027 retainer renewal", stage: "Proposal sent", value: "₹18,00,000", dueIn: -1, waitingOn: "client" },
  { id: "D-27", client: "sunrise", name: "Festive campaign upsell", stage: "Quote requested", value: "₹6,00,000", dueIn: 0, waitingOn: "us" },
  { id: "D-30", client: "kestrel", name: "Dealer social package", stage: "Negotiation", value: "₹4,50,000", dueIn: 5, waitingOn: "client" },
];

export const HIRING = [
  { id: "H-07", role: "Motion designer", candidate: "Karan Joshi", stage: "Interview today, 4 pm", dueIn: 0, waitingOn: "us", forClient: "northwind" },
  { id: "H-09", role: "Copywriter", candidate: "Sana Iqbal", stage: "Panel feedback needed", dueIn: -2, waitingOn: "us" },
];

// Last message in each client thread. from: "client" means we owe a reply.
export const MESSAGES = [
  { client: "northwind", from: "client", at: "Today, 9:40 am", sentDaysAgo: 0, text: "Can we move the 5G launch film review to Monday? Legal still hasn't signed off the claims slide." },
  { client: "sunrise", from: "us", at: "Tuesday, 11:15 am", sentDaysAgo: 3, text: "Sent the three shoot location options. Let us know which one works for you." },
  { client: "kestrel", from: "client", at: "Yesterday, 6:05 pm", sentDaysAgo: 1, text: "Where is the showroom reel? We need it for the dealer meet on Monday." },
];

// The last thing each client said (even if we have replied since)
export const LAST_SAID = [
  { client: "northwind", at: "Today, 9:40 am", text: "Can we move the 5G launch film review to Monday? Legal still hasn't signed off the claims slide." },
  { client: "sunrise", at: "Monday, 4:20 pm", text: "Loved the chai moodboard. Can we see location options before Friday?" },
  { client: "kestrel", at: "Yesterday, 6:05 pm", text: "Where is the showroom reel? We need it for the dealer meet on Monday." },
];