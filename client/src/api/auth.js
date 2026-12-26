// TEMPORARY in-memory stand-in for the backend. Accounts are lost on refresh.
// Later, replace the bodies of these functions with fetch() calls to the server.
const accounts = [
  { name: 'Test User', email: 'test@example.com', password: 'password123' },
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loginUser({ email, password }) {
  await wait(400);

  const account = accounts.find((a) => a.email === email.toLowerCase());
  if (account && account.password === password) {
    return { ok: true, user: { name: account.name, email: account.email } };
  }
  return { ok: false };
}

export async function registerUser({ name, email, password }) {
  await wait(400);

  const normalizedEmail = email.toLowerCase();
  if (accounts.some((a) => a.email === normalizedEmail)) {
    return { ok: false, reason: 'email_taken' };
  }

  accounts.push({ name, email: normalizedEmail, password });
  return { ok: true, user: { name, email: normalizedEmail } };
}