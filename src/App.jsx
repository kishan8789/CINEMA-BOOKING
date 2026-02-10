import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Cinemas from "./pages/Cinemas";
import ShowTime from "./pages/ShowTime";
import Success from "./pages/Success";
import PrivateRoute from "./auth/PrivateRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={
          <PrivateRoute><Dashboard /></PrivateRoute>
        } />

        <Route path="/cinemas/:movieId" element={
          <PrivateRoute><Cinemas /></PrivateRoute>
        } />

        <Route path="/shows/:movieId/:city/:hallId" element={
          <PrivateRoute><ShowTime /></PrivateRoute>
        } />

        <Route path="/success" element={
          <PrivateRoute><Success /></PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}
