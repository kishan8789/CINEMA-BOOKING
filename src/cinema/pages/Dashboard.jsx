import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MOVIES, getUser } from "../data";

export default function Dashboard() {
    const nav = useNavigate();
    const [city, setCity] = useState("");
    const [q, setQ] = useState("");

    const cities = [...new Set(MOVIES.flatMap((m) => m.cities.map((c) => c.name)))];

    const filtered = MOVIES.filter(
        (m) => (!city || m.cities.some((c) => c.name === city)) && m.title.toLowerCase().includes(q.toLowerCase())
    );

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold">Now Showing</h2>
                    <div className="space-x-2">
                        <select className="input w-48 inline-block" onChange={(e) => setCity(e.target.value)}>
                            <option value="">All Cities</option>
                            {cities.map((c) => (
                                <option key={c}>{c}</option>
                            ))}
                        </select>
                        <input className="input w-64 inline-block" placeholder="Search movie" onChange={(e) => setQ(e.target.value)} />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {filtered.map((m) => (
                        <div key={m.id} className="card flex gap-4 items-start">
                            <img
                                className="poster"
                                src={m.poster}
                                alt={m.title}
                                loading="lazy"
                                onError={(e) => (e.currentTarget.src = "https://placehold.co/200x300?text=No+Image")}
                            />
                            <div>
                                <h4 className="text-lg font-medium">{m.title}</h4>
                                <p className="text-sm text-gray-600">{m.year} | {m.language}</p>
                                <div className="mt-3">
                                    <Link className="text-indigo-600 hover:underline" to={`/cinemas/${m.id}`}>View Cinemas</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-6 text-right">
                    <button className="btn" onClick={() => { localStorage.removeItem("user"); nav("/"); }}>
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}
