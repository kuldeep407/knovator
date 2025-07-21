import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-white shadow-md px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">FleetLink</h1>

        <div className="hidden md:flex space-x-6">
          <Link
            to="/"
            className="text-gray-950 font-semibold text-lg hover:text-blue-600"
          >
            Add Vehicle
          </Link>
          <Link
            to="/search"
            className="text-gray-950 font-semibold text-lg hover:text-blue-600"
          >
            Search & Book
          </Link>
          <Link
            to="/bookings"
            className="text-gray-950 font-semibold text-lg hover:text-blue-600"
          >
            My Bookings
          </Link>
        </div>

        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-gray-900 focus:outline-none"
          >
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden mt-4 space-y-3 px-2">
          <Link
            to="/"
            onClick={closeMenu}
            className="block text-gray-950 font-medium text-lg hover:text-blue-600"
          >
            Add Vehicle
          </Link>
          <Link
            to="/search"
            onClick={closeMenu}
            className="block text-gray-950 font-medium text-lg hover:text-blue-600"
          >
            Search & Book
          </Link>
          <Link
            to="/bookings"
            onClick={closeMenu}
            className="block text-gray-950 font-medium text-lg hover:text-blue-600"
          >
            My Bookings
          </Link>
        </div>
      )}
    </nav>
  );
}
