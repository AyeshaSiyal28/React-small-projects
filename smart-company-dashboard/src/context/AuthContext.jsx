import React, { createContext, useState, useEffect } from "react";
import api from "../services/api.js";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // load user from localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");
    if (token && userString) setUser(JSON.parse(userString));
  }, []);

  const login = async (username, password) => {
    try {
      // mock login: query json-server users
      const res = await api.get(`/users?username=${username}&password=${password}`);
      const found = res.data[0];
      if (found) {
        const token = "mock-token-" + Date.now();
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(found));
        setUser(found);
        return { ok: true };
      } else {
        return { ok: false, message: "Invalid credentials" };
      }
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
