import React, { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  const handleSignup = async () => {
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      setUser(userCred.user);
      alert("Signup Successful!");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogin = async () => {
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      setUser(userCred.user);
      alert("Login Successful!");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    alert("Logged out!");
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-3">SmartTimeTable Login</h2>
      {!user ? (
        <>
          <input
            type="email"
            placeholder="Email"
            className="form-control mb-2"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="form-control mb-2"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn btn-primary me-2" onClick={handleLogin}>Login</button>
          <button className="btn btn-success" onClick={handleSignup}>Signup</button>
        </>
      ) : (
        <>
          <p>Welcome, {user.email}</p>
          <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
        </>
      )}
    </div>
  );
}

export default Auth;
