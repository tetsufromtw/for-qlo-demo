import type { Submission, ExtractedField } from "./types";

/**
 * Hero submission — Hudson Valley Brewing Co.
 * One realistic case carried through the entire flow:
 * inbox → extraction → worksheet → quote.
 */

const hudsonValleyFields: ExtractedField[] = [
  // Insured Information
  {
    id: "f-named-insured",
    section: "Insured Information",
    label: "Named Insured",
    value: "Hudson Valley Brewing Co., LLC",
    confidence: 99,
    sourceId: "att-acord",
    sourceSnippet: "NAMED INSURED: Hudson Valley Brewing Co., LLC",
  },
  {
    id: "f-address",
    section: "Insured Information",
    label: "Mailing Address",
    value: "48 Mill Street, Beacon, NY 12508",
    confidence: 98,
    sourceId: "att-acord",
    sourceSnippet: "MAILING ADDRESS: 48 Mill Street, Beacon, NY 12508",
  },
  {
    id: "f-naics",
    section: "Insured Information",
    label: "NAICS Code",
    value: "312120 — Breweries",
    confidence: 96,
    sourceId: "att-acord",
    sourceSnippet: "NAICS: 312120",
  },
  {
    id: "f-fein",
    section: "Insured Information",
    label: "FEIN",
    value: "84-3172219",
    confidence: 97,
    sourceId: "att-acord",
    sourceSnippet: "FEIN: 84-3172219",
  },
  // Coverage Request
  {
    id: "f-lob",
    section: "Coverage Request",
    label: "Lines of Business",
    value: "General Liability + Commercial Property",
    confidence: 95,
    sourceId: "att-email",
    sourceSnippet: "a GL + Property package for a craft brewery client",
  },
  {
    id: "f-effective",
    section: "Coverage Request",
    label: "Target Effective Date",
    value: "September 1, 2026",
    confidence: 93,
    sourceId: "att-email",
    sourceSnippet: "they need coverage bound by 9/1",
  },
  {
    id: "f-gl-limits",
    section: "Coverage Request",
    label: "Requested GL Limits",
    value: "$1M / $2M",
    confidence: 91,
    sourceId: "att-email",
    sourceSnippet: "standard $1M/$2M limits on the GL side",
  },
  {
    id: "f-tiv",
    section: "Coverage Request",
    label: "Total Insurable Value",
    value: "$4,250,000",
    confidence: 88,
    sourceId: "att-sov",
    sourceSnippet: "TOTAL TIV: $4,250,000 (2 locations)",
  },
  // Operations
  {
    id: "f-revenue",
    section: "Operations",
    label: "Annual Revenue",
    value: "$8,500,000",
    confidence: 94,
    sourceId: "att-acord",
    sourceSnippet: "ANNUAL GROSS SALES: $8,500,000",
  },
  {
    id: "f-employees",
    section: "Operations",
    label: "Employees",
    value: "120 (2 locations)",
    confidence: 92,
    sourceId: "att-acord",
    sourceSnippet: "# EMPLOYEES: 120 · LOCATIONS: 2",
  },
  {
    id: "f-taproom",
    section: "Operations",
    label: "Taproom / On-premise Sales",
    value: "~35% of revenue",
    confidence: 74,
    sourceId: "att-email",
    sourceSnippet:
      "a good amount of taproom business, I'd estimate a third of revenue, maybe more",
  },
  // Loss History
  {
    id: "f-loss-count",
    section: "Loss History",
    label: "Claims (3 yrs)",
    value: "1 claim — $18,400 paid",
    confidence: 96,
    sourceId: "att-loss",
    sourceSnippet: "2024 · Slip & fall (taproom) · PAID: $18,400 · CLOSED",
  },
  {
    id: "f-loss-open",
    section: "Loss History",
    label: "Open Claims",
    value: "None",
    confidence: 97,
    sourceId: "att-loss",
    sourceSnippet: "OPEN CLAIMS: 0",
  },
];

export const heroSubmission: Submission = {
  id: "SUB-2481",
  broker: {
    name: "Sarah Chen",
    company: "Marsh McLennan Agency",
    email: "sarah.chen@marshmma.com",
    initials: "SC",
  },
  insured: {
    name: "Hudson Valley Brewing Co.",
    industry: "Craft Brewery",
    address: "Beacon, NY",
    revenue: "$8.5M",
    employees: 120,
  },
  type: "new",
  status: "ready",
  receivedAt: "Today, 9:14 AM",
  effectiveDate: "Sep 1, 2026",
  linesOfBusiness: ["General Liability", "Property"],
  attachments: [
    { id: "att-email", name: "Broker email", type: "email" },
    { id: "att-acord", name: "ACORD 125 — Application.pdf", type: "acord", pages: 4 },
    { id: "att-loss", name: "Loss Runs 2023–2026.pdf", type: "loss_run", pages: 3 },
    { id: "att-sov", name: "Statement of Values.xlsx", type: "sov" },
  ],
  emailSubject: "New Business — Hudson Valley Brewing Co. (GL + Property, eff 9/1)",
  emailBody: `Hi team,

Hoping you can help with a new business opportunity. I'm looking for a GL + Property package for a craft brewery client — Hudson Valley Brewing Co. out of Beacon, NY.

Solid account: $8.5M in annual sales across two locations, 120 employees, clean ops. They do a good amount of taproom business, I'd estimate a third of revenue, maybe more. One small slip & fall in '24, closed at $18.4K — loss runs attached.

They need coverage bound by 9/1, standard $1M/$2M limits on the GL side. ACORD 125, loss runs, and SOV attached.

Let me know your appetite — would love to get an indication this week.

Best,
Sarah Chen
Marsh McLennan Agency`,
  extractedFields: hudsonValleyFields,
};

/** Supporting inbox rows — different brokers, industries, and stages. */
export const submissions: Submission[] = [
  heroSubmission,
  {
    id: "SUB-2482",
    broker: {
      name: "Marcus Webb",
      company: "Alliant Insurance Services",
      email: "mwebb@alliant.com",
      initials: "MW",
    },
    insured: {
      name: "Redline Logistics LLC",
      industry: "Trucking & Warehousing",
      address: "Newark, NJ",
    },
    type: "renewal",
    status: "processing",
    receivedAt: "Today, 9:02 AM",
    effectiveDate: "Oct 1, 2026",
    linesOfBusiness: ["Commercial Auto", "General Liability"],
    attachments: [
      { id: "a1", name: "Renewal app.pdf", type: "acord", pages: 6 },
      { id: "a2", name: "Fleet schedule.xlsx", type: "other" },
      { id: "a3", name: "Loss runs.pdf", type: "loss_run", pages: 5 },
    ],
    emailSubject: "Renewal — Redline Logistics (eff 10/1)",
  },
  {
    id: "SUB-2480",
    broker: {
      name: "Priya Raman",
      company: "HUB International",
      email: "priya.raman@hubinternational.com",
      initials: "PR",
    },
    insured: {
      name: "Coastal Kitchen Group",
      industry: "Restaurants (4 locations)",
      address: "Charleston, SC",
    },
    type: "new",
    status: "needs_info",
    receivedAt: "Today, 8:47 AM",
    effectiveDate: "Aug 15, 2026",
    linesOfBusiness: ["Package", "Liquor Liability"],
    attachments: [{ id: "a1", name: "ACORD 125.pdf", type: "acord", pages: 4 }],
    emailSubject: "New restaurant group — package + liquor",
  },
  {
    id: "SUB-2479",
    broker: {
      name: "Tom Okafor",
      company: "Brown & Brown",
      email: "tokafor@bbrown.com",
      initials: "TO",
    },
    insured: {
      name: "Summit Fitness Holdings",
      industry: "Fitness Studios",
      address: "Denver, CO",
    },
    type: "new",
    status: "ready",
    receivedAt: "Yesterday, 4:31 PM",
    effectiveDate: "Sep 15, 2026",
    linesOfBusiness: ["General Liability"],
    attachments: [
      { id: "a1", name: "Application.pdf", type: "acord", pages: 3 },
      { id: "a2", name: "Loss runs.pdf", type: "loss_run", pages: 2 },
    ],
    emailSubject: "GL for boutique fitness chain — 6 studios",
  },
  {
    id: "SUB-2478",
    broker: {
      name: "Elena Vasquez",
      company: "Lockton Companies",
      email: "evasquez@lockton.com",
      initials: "EV",
    },
    insured: {
      name: "Ironwood Fabrication Inc.",
      industry: "Metal Fabrication",
      address: "Pittsburgh, PA",
    },
    type: "renewal",
    status: "in_review",
    receivedAt: "Yesterday, 2:15 PM",
    effectiveDate: "Sep 1, 2026",
    linesOfBusiness: ["General Liability", "Property", "Inland Marine"],
    attachments: [
      { id: "a1", name: "Renewal package.pdf", type: "acord", pages: 8 },
      { id: "a2", name: "SOV.xlsx", type: "sov" },
    ],
    emailSubject: "Ironwood renewal — updated SOV attached",
  },
  {
    id: "SUB-2477",
    broker: {
      name: "James Park",
      company: "Gallagher",
      email: "james_park@ajg.com",
      initials: "JP",
    },
    insured: {
      name: "Bluebird Daycare Centers",
      industry: "Child Care (3 locations)",
      address: "Columbus, OH",
    },
    type: "new",
    status: "quoted",
    receivedAt: "Yesterday, 11:08 AM",
    effectiveDate: "Aug 1, 2026",
    linesOfBusiness: ["Package", "Abuse & Molestation"],
    attachments: [
      { id: "a1", name: "ACORD 125.pdf", type: "acord", pages: 4 },
      { id: "a2", name: "Staff roster.pdf", type: "other", pages: 2 },
    ],
    emailSubject: "Daycare package — 3 locations, clean history",
  },
  {
    id: "SUB-2476",
    broker: {
      name: "Marcus Webb",
      company: "Alliant Insurance Services",
      email: "mwebb@alliant.com",
      initials: "MW",
    },
    insured: {
      name: "Apex Crane & Rigging",
      industry: "Crane Operations",
      address: "Houston, TX",
    },
    type: "new",
    status: "declined",
    receivedAt: "Monday, 3:40 PM",
    effectiveDate: "Aug 20, 2026",
    linesOfBusiness: ["General Liability", "Umbrella"],
    attachments: [{ id: "a1", name: "Application.pdf", type: "acord", pages: 5 }],
    emailSubject: "Crane operator — GL + $10M umbrella",
  },
];

export function getSubmission(id: string): Submission | undefined {
  return submissions.find((s) => s.id === id);
}

/** Inbox metrics bar — the throughput story in three numbers. */
export const inboxMetrics = [
  {
    label: "Received today",
    value: String(submissions.filter((s) => s.receivedAt.startsWith("Today")).length),
  },
  {
    label: "Ready for review",
    value: String(submissions.filter((s) => s.status === "ready").length),
  },
  { label: "Avg. intake time", value: "1m 24s", note: "vs 32m manual" },
];
