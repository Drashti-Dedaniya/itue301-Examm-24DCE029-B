import { createContext, useContext, useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('swift-session')) || {};
    } catch {
      return {};
    }
  });

  function logout() {
    localStorage.removeItem('swift-session');
    setSession({});
  }

  async function login(email, password) {
    const response = await fetch(`${API}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Unable to sign in. Check your credentials.');

    const data = result.data || result;
    const customer = data.customer || data.user || null;
    const nextSession = {
      customer,
      token: data.token,
      role: data.role || customer?.role || 'customer',
    };
    if (!nextSession.token) throw new Error('The server did not return an access token.');

    setSession(nextSession);
    localStorage.setItem('swift-session', JSON.stringify(nextSession));
    return nextSession;
  }

  return (
    <AuthContext.Provider value={{
      customer: session.customer || null,
      token: session.token || null,
      role: session.role || null,
      login,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}