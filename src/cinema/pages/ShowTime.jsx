import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MOVIES, saveBooking, getUser } from "../data";

export default function ShowTime() {
    const { movieId, city, hallId } = useParams();
    const nav = useNavigate();

    const movie = MOVIES.find((m) => m.id === movieId);
    const hall = movie?.cities.find((c) => c.name === city)?.halls.find((h) => h.id === hallId);

    function book(time) {
        const user = getUser();
        saveBooking({
            user: user?.email,
            movie: movie.title,
            city,
            hall: hall.name,
            date: new Date().toDateString(),
            time,
        });
        nav("/success");
    }

    if (!hall) return <div className="min-h-screen p-6">Show not found</div>;

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-2xl mx-auto card">
                <h3 className="text-xl font-semibold mb-4">{hall.name}</h3>
                <div className="flex gap-3 flex-wrap">
                    {hall.times.map((t) => (
                        <button key={t} className="btn" onClick={() => book(t)}>
                            {t}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
