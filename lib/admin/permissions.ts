export const studioRoles = ["owner", "admin", "editor", "viewer"] as const;
export type StudioRole = (typeof studioRoles)[number];

const managers = ["owner", "admin"] as const;
const readers = ["owner", "admin", "viewer"] as const;

const matrix = {
  users: ["owner"],
  settings: managers,
  integrations: ["owner"],
  inquiries: readers,
  manageInquiries: managers,
  products: managers,
  journal: ["owner", "admin", "editor"],
  publishJournal: managers,
  careers: readers,
  manageCareers: managers,
  media: studioRoles,
  manageMedia: ["owner", "admin", "editor"],
  subscribers: managers,
  activity: managers,
  analytics: managers,
  exports: managers,
} satisfies Record<string, readonly StudioRole[]>;

export type Permission = keyof typeof matrix;

export function can(role: StudioRole, permission: Permission) {
  return (matrix[permission] as readonly StudioRole[]).includes(role);
}

export function isStudioRole(value: unknown): value is StudioRole {
  return studioRoles.some((role) => role === value);
}

export function requiresTwoFactor(role: StudioRole) {
  return role === "owner" || role === "admin";
}
