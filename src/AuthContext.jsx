import { createContext, useContext, useState, useEffect } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";
const STORAGE_KEY = "secretTunnelToken";

const AuthContext = createContext();

// Reusable function for API requests
async function request(endpoint, options = {}) {
  const response = await fetch(`${API}${endpoint}`, options);
  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Request failed.");
  }

  return result;
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [location, setLocation] = useState("GATE");

  // Restore the saved token when the app loads
  useEffect(() => {
    const savedToken = sessionStorage.getItem(STORAGE_KEY);

    if (savedToken) {
      setToken(savedToken);
      setLocation("TABLET");
    }
  }, []);

  // Register the user
  async function signup(username) {
    if (!username.trim()) {
      throw new Error("Please enter your name.");
    }

    const result = await request("/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username.trim(),
        password: "secret-tunnel-practice",
      }),
    });

    if (!result.token) {
      throw new Error("No token was received.");
    }

    setToken(result.token);
    sessionStorage.setItem(STORAGE_KEY, result.token);
    setLocation("TABLET");
  }

  // Authenticate the user
  async function authenticate() {
    if (!token) {
      throw new Error("No authentication token found.");
    }

    await request("/authenticate", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setLocation("TUNNEL");
  }

  // Reset the adventure
  function restart() {
    sessionStorage.removeItem(STORAGE_KEY);
    setToken(null);
    setLocation("GATE");
  }

  const value = {
    location,
    signup,
    authenticate,
    restart,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}
