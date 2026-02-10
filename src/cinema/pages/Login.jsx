import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { setUser } from "../data";

export default function Login() {
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [err, setErr] = useState("");

    function login() {
        setErr("");
        const emailTrim = email.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailTrim || !pass) return setErr("Please enter email and password");
        if (!emailRegex.test(emailTrim)) return setErr("Please enter a valid email address");

        const users = JSON.parse(localStorage.getItem("users")) || [];
        const found = users.find((u) => u.email === emailTrim && u.pass === pass);
        if (!found) return setErr("Invalid email or password");
        setUser(found);
        nav("/dashboard");
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="w-full max-w-md card">
                <h2 className="text-2xl font-semibold mb-4">Login</h2>
                <div className="space-y-3">
                    <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input className="input" type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} />
                    {err && <p className="text-red-500 text-sm">{err}</p>}
                    <button className="btn w-full" onClick={login}>
                        Login
                    </button>
                </div>
                <p className="mt-4 text-center text-sm">
                    <Link to="/register" className="text-indigo-600 hover:underline">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}
