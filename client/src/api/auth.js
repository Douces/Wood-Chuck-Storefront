// TEMPORARY: stands in for the real API until the Express backend and
// database exist. Later, replace the body of loginUser with a fetch()
// call to the server.
const TEST_ACCOUNT = {
  name: 'Test User',
  email: 'test@example.com',
  password: 'password123',
};

export async function loginUser({ email, password }) {
  // simulate a short network delay
  await new Promise((resolve) => setTimeout(resolve, 400));

  const emailMatches = email.toLowerCase() === TEST_ACCOUNT.email;
  if (emailMatches && password === TEST_ACCOUNT.password) {
    return {
      ok: true,
      user: { name: TEST_ACCOUNT.name, email: TEST_ACCOUNT.email },
    };
  }

  return { ok: false };
}