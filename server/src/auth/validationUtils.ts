export type Credentials = { username: string; password: string };
export type SignUpDetails = Credentials & { fullName: string; phoneNumber: string };
export type Validation<Value> = { success: true; data: Value } | { success: false; error: string };

const USERNAME_PATTERN = /^[a-z0-9._-]{3,30}$/i;
const PHONE_PATTERN = /^[+\d][\d\s()-]{4,19}$/;
const PASSWORD_MIN_LENGTH = 8;
// bcrypt ignores everything after 72 bytes.
const PASSWORD_MAX_BYTES = 72;
const FULL_NAME_MAX_LENGTH = 80;

// Only text passes: an object or a list here could change the meaning of a query.
function readText(body: unknown, field: string): string {
  if (typeof body !== 'object' || body === null) return '';
  const value = (body as Record<string, unknown>)[field];
  return typeof value === 'string' ? value : '';
}

export function parseCredentials(body: unknown): Validation<Credentials> {
  const username = readText(body, 'username').trim();
  const password = readText(body, 'password');
  if (!username || !password) return { success: false, error: 'Enter your username and password.' };
  return { success: true, data: { username, password } };
}

export function parseSignUpDetails(body: unknown): Validation<SignUpDetails> {
  const username = readText(body, 'username').trim();
  const password = readText(body, 'password');
  const fullName = readText(body, 'fullName').trim();
  const phoneNumber = readText(body, 'phoneNumber').trim();

  if (!USERNAME_PATTERN.test(username)) {
    return { success: false, error: 'The username needs 3 to 30 letters, numbers, dots, dashes or underscores.' };
  }
  if (password.length < PASSWORD_MIN_LENGTH) {
    return { success: false, error: `The password needs at least ${PASSWORD_MIN_LENGTH} characters.` };
  }
  if (Buffer.byteLength(password) > PASSWORD_MAX_BYTES) {
    return { success: false, error: 'The password is too long.' };
  }
  if (!fullName || fullName.length > FULL_NAME_MAX_LENGTH) {
    return { success: false, error: `Enter your full name, up to ${FULL_NAME_MAX_LENGTH} characters.` };
  }
  if (phoneNumber && !PHONE_PATTERN.test(phoneNumber)) {
    return { success: false, error: 'The phone number is not valid.' };
  }

  return { success: true, data: { username, password, fullName, phoneNumber } };
}
