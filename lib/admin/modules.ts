import type { Permission } from "./permissions";

export type Field = {
  key: string;
  label: string;
  kind?: "text" | "long" | "choice" | "boolean" | "url" | "number" | "date";
  required?: boolean;
  choices?: readonly string[];
  max?: number;
};

type Module = {
  title: string;
  collection: string;
  read: Permission;
  write?: Permission;
  columns: readonly (readonly [string, string])[];
  fields?: readonly Field[];
  create?: boolean;
  archive?: boolean;
  export?: boolean;
  search?: readonly string[];
  status?: readonly string[];
};

const inquiryStatuses = [
  "new",
  "in_progress",
  "replied",
  "qualified",
  "won",
  "lost",
  "spam",
  "archived",
];
const productStatuses = [
  "concept",
  "building",
  "coming_soon",
  "early_access",
  "live",
  "paused",
  "retired",
];
export const caseBlocks = [
  ["problem", "Problem"],
  ["approach", "Approach"],
  ["solution", "Solution"],
  ["build", "Build notes"],
  ["results", "Results"],
  ["lessons", "Lessons"],
  ["next", "Next steps"],
] as const;

export const modules = {
  inquiries: {
    title: "Inquiries",
    collection: "inquiries",
    read: "inquiries",
    write: "manageInquiries",
    columns: [
      ["createdAt", "Received"],
      ["name", "Name"],
      ["email", "Email"],
      ["type", "Type"],
      ["service", "Service"],
      ["status", "Status"],
      ["assigneeId", "Assignee"],
    ],
    fields: [
      {
        key: "status",
        label: "Status",
        kind: "choice",
        choices: inquiryStatuses,
        required: true,
      },
      { key: "assigneeId", label: "Assignee", kind: "choice" },
      { key: "newNote", label: "Add private note", kind: "long", max: 2000 },
    ],
    status: inquiryStatuses,
    search: ["name", "email", "message", "service"],
    archive: true,
    export: true,
  },
  products: {
    title: "Products",
    collection: "products",
    read: "products",
    write: "products",
    columns: [
      ["name", "Name"],
      ["slug", "Slug"],
      ["status", "Status"],
      ["visible", "Published"],
      ["order", "Order"],
      ["updatedAt", "Updated"],
    ],
    fields: [
      { key: "name", label: "Name", required: true },
      { key: "slug", label: "Slug", required: true },
      { key: "oneLiner", label: "One-line description", max: 200 },
      { key: "description", label: "Description", kind: "long" },
      { key: "audience", label: "Audience" },
      { key: "features", label: "Features, one per line", kind: "long" },
      { key: "productUrl", label: "Product URL", kind: "url" },
      { key: "earlyAccessUrl", label: "Early-access URL", kind: "url" },
      { key: "order", label: "Display order", kind: "number" },
      {
        key: "status",
        label: "Status",
        kind: "choice",
        choices: productStatuses,
        required: true,
      },
      { key: "visible", label: "Publish on the public site", kind: "boolean" },
      {
        key: "isPlaceholder",
        label: "Contains placeholder content",
        kind: "boolean",
      },
    ],
    status: productStatuses,
    search: ["name", "slug", "oneLiner"],
    create: true,
    archive: true,
    export: true,
  },
  "case-studies": {
    title: "Case studies",
    collection: "caseStudies",
    read: "products",
    write: "products",
    columns: [
      ["productSlug", "Product"],
      ["published", "Published"],
      ["updatedAt", "Updated"],
    ],
    fields: [
      { key: "productSlug", label: "Product slug", required: true },
      ...caseBlocks.flatMap(([key, label]): Field[] => [
        { key, label, kind: "long" },
        {
          key: key + "Placeholder",
          label: label + " contains placeholder text",
          kind: "boolean",
        },
      ]),
      { key: "published", label: "Publish case study", kind: "boolean" },
    ],
    create: true,
    archive: true,
    export: true,
    search: ["productSlug"],
  },
  journal: {
    title: "Journal",
    collection: "posts",
    read: "journal",
    write: "journal",
    columns: [
      ["title", "Title"],
      ["category", "Category"],
      ["status", "Status"],
      ["publishAt", "Publish time"],
      ["updatedAt", "Updated"],
    ],
    fields: [
      { key: "title", label: "Title", required: true },
      { key: "slug", label: "Slug", required: true },
      { key: "excerpt", label: "Excerpt", max: 320 },
      {
        key: "body",
        label: "Body (Markdown)",
        kind: "long",
        max: 30000,
        required: true,
      },
      {
        key: "category",
        label: "Category",
        kind: "choice",
        choices: ["Announcements", "Product updates", "Engineering", "Studio"],
        required: true,
      },
      { key: "tags", label: "Tags, one per line", kind: "long" },
      { key: "seoTitle", label: "SEO title", max: 100 },
      { key: "coverAssetId", label: "Journal cover media ID (optional)" },
      { key: "seoDescription", label: "SEO description", max: 320 },
      {
        key: "status",
        label: "Status",
        kind: "choice",
        choices: ["draft", "scheduled", "published"],
        required: true,
      },
      { key: "publishAt", label: "Scheduled publication (UTC)", kind: "date" },
      {
        key: "isPlaceholder",
        label: "Contains placeholder content",
        kind: "boolean",
      },
    ],
    status: ["draft", "scheduled", "published"],
    search: ["title", "slug", "category"],
    create: true,
    archive: true,
    export: true,
  },
  jobs: {
    title: "Careers and roles",
    collection: "jobs",
    read: "careers",
    write: "manageCareers",
    columns: [
      ["title", "Title"],
      ["type", "Type"],
      ["location", "Location"],
      ["status", "Status"],
    ],
    fields: [
      { key: "title", label: "Title", required: true },
      { key: "type", label: "Employment type", required: true },
      { key: "location", label: "Location", required: true },
      {
        key: "description",
        label: "Description",
        kind: "long",
        required: true,
      },
      {
        key: "status",
        label: "Status",
        kind: "choice",
        choices: ["closed", "open"],
        required: true,
      },
    ],
    status: ["open", "closed"],
    search: ["title", "type", "location"],
    create: true,
    archive: true,
    export: true,
  },
  applications: {
    title: "Applications",
    collection: "applications",
    read: "careers",
    write: "manageCareers",
    columns: [
      ["createdAt", "Received"],
      ["name", "Name"],
      ["email", "Email"],
      ["status", "Status"],
    ],
    fields: [
      {
        key: "status",
        label: "Status",
        kind: "choice",
        choices: ["new", "in_review", "contacted", "closed"],
        required: true,
      },
    ],
    status: ["new", "in_review", "contacted", "closed"],
    search: ["name", "email"],
    archive: true,
    export: true,
  },
  subscribers: {
    title: "Newsletter subscribers",
    collection: "subscribers",
    read: "subscribers",
    columns: [
      ["email", "Email"],
      ["status", "Status"],
      ["source", "Source"],
      ["consentAt", "Consent date"],
      ["lastSyncedAt", "Last provider sync"],
    ],
    status: ["pending", "active", "unsubscribed"],
    search: ["email", "source"],
    export: true,
  },
  media: {
    title: "Media library",
    collection: "mediaAssets",
    read: "media",
    write: "manageMedia",
    columns: [
      ["filename", "Filename"],
      ["alt", "Alt text"],
      ["mimeType", "Type"],
      ["folder", "Folder"],
      ["size", "Bytes"],
    ],
    fields: [
      { key: "filename", label: "Display filename", required: true },
      { key: "alt", label: "Alt text", required: true, max: 250 },
      {
        key: "folder",
        label: "Folder",
        kind: "choice",
        choices: [
          "logos",
          "product",
          "journal",
          "press",
          "brand",
          "applications",
        ],
        required: true,
      },
      { key: "tags", label: "Tags, one per line", kind: "long" },
    ],
    search: ["filename", "alt", "folder"],
    archive: true,
  },
  activity: {
    title: "Activity log",
    collection: "activityLogs",
    read: "activity",
    columns: [
      ["at", "When"],
      ["actorId", "Actor"],
      ["action", "Action"],
      ["entityType", "Record type"],
      ["summary", "Summary"],
    ],
    search: ["action", "entityType", "summary"],
    export: true,
  },
} satisfies Record<string, Module>;

export type ModuleName = keyof typeof modules;

export function getModule(name: string): Module | undefined {
  return Object.hasOwn(modules, name) ? modules[name as ModuleName] : undefined;
}
