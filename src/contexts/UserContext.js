import React, { createContext, useState, useEffect } from "react";
import { auth } from "../firebase";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setRole(currentUser.email.includes("admin") ? "admin" : "user");
      } else {
        setRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    try {
      await auth.signOut();
      setUser(null);
      setRole(null);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <UserContext.Provider value={{ user, role, setUser, logout, loading }}>
      {children}
    </UserContext.Provider>
  );
};

