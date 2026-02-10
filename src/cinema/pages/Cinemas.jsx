import React from "react";
import { useParams, Link } from "react-router-dom";
import { MOVIES } from "../data";

export default function Cinemas() {
    const { movieId } = useParams();
    const movie = MOVIES.find((m) => m.id === movieId);

    if (!movie) return <div className="min-h-screen p-6">Movie not found</div>;

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-start gap-6 mb-4">
                    <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-40 h-auto rounded shadow"
                        loading="lazy"
                        onError={(e) => (e.currentTarget.src = "https://placehold.co/200x300?text=No+Image")}
                    />
                    <div>
                        <h2 className="text-2xl font-semibold">{movie.title} - Cinemas</h2>
                        <p className="text-sm text-gray-600">{movie.year} • {movie.language} • Rating: {movie.rating}</p>
                    </div>
                </div>

                <div className="space-y-4">
                    {movie.cities.map((c) => (
                        <div key={c.name} className="card">
                            <h3 className="font-medium mb-2">{c.name}</h3>
                            <div className="space-y-3">
                                {c.halls.map((h) => (
                                    <div key={h.id} className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-semibold">{h.name}</h4>
                                            <p className="text-sm text-gray-600">{h.location}</p>
                                        </div>
                                        <Link className="btn" to={`/shows/${movie.id}/${c.name}/${h.id}`}>Select Show</Link>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
