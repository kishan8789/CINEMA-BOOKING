import React from "react";

export default function Success() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="card text-center">
                <h2 className="text-2xl">✅ Your ticket has been successfully booked.</h2>
                <p className="mt-4 text-sm text-gray-600">Check your bookings in local storage.</p>
            </div>
        </div>
    );
}
