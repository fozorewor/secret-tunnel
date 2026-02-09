import { createContext, useContext, useState } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [location, setLocation] = useState("GATE");

  // TODO: signup
  async function signup(formData) {
    const name = formData.get("name");

    const response = await fetch(`${API}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    const result = await response.json();
    // store token
    setToken(result.token);
    // move to tablet
    setLocation("TABLET");
  }

  // TODO: authenticate
  async function authenticate() {
    if (!token) {
      throw new Error("No token found");
    }

    const response = await fetch(`${API}/authenticate`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Authentication failed");
    }

    // move to tunnel
    setLocation("TUNNEL");
  }

  const value = { 
    location,
    token,
    signup,
    authenticate,
   };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
