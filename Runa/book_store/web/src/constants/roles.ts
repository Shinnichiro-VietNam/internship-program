export const ROLE = {
  ADMIN: 'admin',
  READER: 'reader',
} as const;

export type Role = (typeof ROLE)[keyof typeof ROLE];
