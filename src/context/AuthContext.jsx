import { createContext, useContext, useState } from 'react';
import { CURRENT_USERS, SCHOOL } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [school] = useState(SCHOOL);

  const login = (role) => {
    setUser(CURRENT_USERS[role]);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, school, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
