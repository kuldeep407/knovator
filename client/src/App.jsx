import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import AddVehicle from "./pages/AddVehicle";
import SearchBook from "./pages/SearchBook";
import Navbar from "./components/Navbar";
import ViewBookings from "./pages/ViewBookings";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<AddVehicle />} />
          <Route path="/search" element={<SearchBook />} />
          <Route path="/bookings" element={<ViewBookings />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
