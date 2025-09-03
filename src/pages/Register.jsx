import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [err,       setErr]       = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", cred.user.uid), {
        firstName, lastName, email, createdAt: serverTimestamp()
      });
      navigate("/login"); // redirect to login after successful sign-up
    } catch (e) {
      setErr("Could not register. Try a different email or stronger password.");
    }
  }

  return (
    <div className="container">
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <input className="input" placeholder="First name" value={firstName}
               onChange={(e) => setFirstName(e.target.value)} required />
        <input className="input" placeholder="Last name" value={lastName}
               onChange={(e) => setLastName(e.target.value)} required />
        <input className="input" type="email" placeholder="Email" value={email}
               onChange={(e) => setEmail(e.target.value)} required />
        <input className="input" type="password" placeholder="Password" value={password}
               onChange={(e) => setPassword(e.target.value)} required />
        {err && <div className="error">{err}</div>}
        <button className="btn" type="submit">Sign Up</button>
      </form>

      <p style={{ marginTop: 12 }}>
        Already have an account? <Link className="link" to="/login">Login</Link>
      </p>
    </div>
  );
}
