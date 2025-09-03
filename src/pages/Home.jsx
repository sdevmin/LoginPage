import React from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const user = auth.currentUser;

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  return (
    <div className="container">
      <h2>Welcome</h2>
      <p>You are logged in as <b>{user?.email}</b></p>
      <button className="btn" onClick={handleLogout}>Logout</button>
    </div>
  );
}
