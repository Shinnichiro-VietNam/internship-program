export const STATUS = {
  LOADING: 'loading',
  EMPTY: 'empty',
  ERROR: 'error',
  NOTFOUND: 'notfound',
  READY: 'ready',
} as const;

export type Status = (typeof STATUS)[keyof typeof STATUS];
