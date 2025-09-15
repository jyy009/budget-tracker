import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";

const AuthContext = createContext(null);


export const AuthProvider = ({ children }) => {

  const [token, setToken] = useState(
    () => localStorage.getItem("token") || null
  );


  const [user, setUser] = useState(null);

  // Sync token to localStorage when it changes
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  // Login function to store token and optionally user info
  const login = (newToken, userData) => {
    setToken(newToken);
    if (userData) setUser(userData);
  };

  // Logout function to clear token and user data
  const logout = () => {
    setToken(null);
    setUser(null);
  };

  // Memoize the context value to avoid unnecessary re-renders
  const value = useMemo(
    () => ({
      token,
      user,
      login,
      logout,
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
