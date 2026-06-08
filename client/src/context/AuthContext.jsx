import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("medifund_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("medifund_token") || null;
  });

  const login = (userData, tokenData) => {
    localStorage.setItem("medifund_user", JSON.stringify(userData));
    localStorage.setItem("medifund_token", tokenData);

    setUser(userData);
    setToken(tokenData);
  };

  const logout = () => {
    localStorage.removeItem("medifund_user");
    localStorage.removeItem("medifund_token");

    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isLoggedIn: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
