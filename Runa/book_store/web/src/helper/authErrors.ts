const authMessages: Record<string, string> = {
  'Invalid credentials.': 'Email or password is incorrect.',
  'This account is not an admin.': 'This account cannot sign in here.',
  'The given data was invalid.': 'Check the form and try again.',
  'Something wrong.': 'Could not continue. Try again.',
  Unauthenticated: 'Could not continue. Try again.',
  'Unauthenticated.': 'Could not continue. Try again.',
};

export function simpleAuthMessage(message: string): string {
  return authMessages[message] ?? message;
}

export function fieldError(
  show: boolean,
  message: string | undefined,
): string | undefined {
  return show ? message : undefined;
}
