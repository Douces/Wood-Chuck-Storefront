import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// TEMPORARY: fake login state until the real backend exists.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = () => setUser({ name: 'Test User', email: 'test@example.com' });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}