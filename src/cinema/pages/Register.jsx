import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [err, setErr] = useState("");

    function register() {
        setErr("");
        const emailTrim = email.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailTrim || !pass) return setErr("Please enter email and password");
        if (!emailRegex.test(emailTrim)) return setErr("Please enter a valid email address");
        if (pass.length < 6) return setErr("Password must be at least 6 characters");

        const users = JSON.parse(localStorage.getItem("users")) || [];
        if (users.some((u) => u.email === emailTrim)) return setErr("Email is already registered");

        users.push({ email: emailTrim, pass });
        localStorage.setItem("users", JSON.stringify(users));
        alert("Registered!");
        nav("/");
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="w-full max-w-md card">
                <h2 className="text-2xl font-semibold mb-4">Register</h2>
                <div className="space-y-3">
                    <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input className="input" type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} />
                    {err && <p className="text-red-500 text-sm">{err}</p>}
                    <button className="btn w-full" onClick={register}>
                        Register
                    </button>
                </div>
            </div>
        </div>
    );
}
