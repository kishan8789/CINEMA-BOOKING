import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Cinemas from "./pages/Cinemas";
import ShowTime from "./pages/ShowTime";
import Success from "./pages/Success";
import { getUser } from "./data";

const Private = ({ children }) => (getUser() ? children : <Navigate to="/" />);

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Private><Dashboard /></Private>} />
                <Route path="/cinemas/:movieId" element={<Private><Cinemas /></Private>} />
                <Route path="/shows/:movieId/:city/:hallId" element={<Private><ShowTime /></Private>} />
                <Route path="/success" element={<Private><Success /></Private>} />
            </Routes>
        </BrowserRouter>
    );
}
