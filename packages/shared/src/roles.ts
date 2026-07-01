/** Roles in the new admin platform — biller/cashier stay on old POS only */
export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  MANAGER: 'MANAGER',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_LABELS: Record<Role, { en: string; ur: string }> = {
  SUPER_ADMIN: { en: 'Super Admin', ur: 'سپر ایڈمن' },
  MANAGER: { en: 'Manager', ur: 'مینیجر' },
};

/** Default home route per role */
export const ROLE_HOME: Record<Role, string> = {
  SUPER_ADMIN: '/admin',
  MANAGER: '/manager',
};

export function isRole(value: string): value is Role {
  return value === ROLES.SUPER_ADMIN || value === ROLES.MANAGER;
}

export function canAccessAdmin(role: Role): boolean {
  return role === ROLES.SUPER_ADMIN;
}

export function canAccessManager(role: Role): boolean {
  return role === ROLES.MANAGER || role === ROLES.SUPER_ADMIN;
}
