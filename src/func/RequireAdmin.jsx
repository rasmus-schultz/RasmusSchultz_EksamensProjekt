import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getUser } from "./getUser";

export function RequireAdmin({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    getUser().then((user) => {
      setUser(user);
      setChecking(false);
    });
  }, []);

  // Wait for getUser() to finish
  if (checking) {
    return <p>Checking login...</p>;
  }

  // User isn't logged in or isn't admin, return login
  if (!user || user.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  // User is admin, return target page
  return children;
}
