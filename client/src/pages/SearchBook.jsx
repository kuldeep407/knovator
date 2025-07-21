import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Spinner from "../components/Spinner";

export default function SearchBook() {
  const [query, setQuery] = useState({
    capacityRequired: "",
    fromPincode: "",
    toPincode: "",
    startTime: "",
  });

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setQuery({ ...query, [e.target.name]: e.target.value });
  };

  const searchVehicles = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/vehicles/available`,
        { params: query }
      );

      if (data.success) {
        setVehicles(data.availableVehicles);
        if (data.availableVehicles.length === 0) {
          toast("No vehicles available.");
        }
      } else {
        toast.error(data.message || "Failed to fetch vehicles.");
        setVehicles([]);
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const bookNow = async (vehicle) => {
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/bookings`,
        {
          vehicleId: vehicle._id,
          fromPincode: query.fromPincode,
          toPincode: query.toPincode,
          startTime: query.startTime,
          customerId: "customer123",
        }
      );

      if (data.success) {
        toast.success("Booking successful!");
      } else {
        toast.error(data.message || "Booking failed.");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Booking failed.");
    }
  };

  return (
    <div className="px-4">
      <div className="max-w-3xl mx-auto bg-white p-6 sm:p-8 rounded-md shadow mt-10">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-gray-800 text-center">
          Search Vehicles
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="capacityRequired"
            placeholder="Required Capacity"
            type="number"
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            onChange={handleChange}
            required
          />
          <input
            name="fromPincode"
            placeholder="From Pincode"
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            onChange={handleChange}
            required
          />
          <input
            name="toPincode"
            placeholder="To Pincode"
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            onChange={handleChange}
            required
          />
          <input
            name="startTime"
            type="datetime-local"
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            onChange={handleChange}
            required
          />
        </div>

        <button
          onClick={searchVehicles}
          className="mt-6 w-full bg-gray-900 text-white py-3 rounded-md hover:bg-gray-800 transition duration-200"
        >
          {loading ? <Spinner /> : "Search Availability"}
        </button>
      </div>

      <div className="mt-10 mb-20 space-y-6 max-w-3xl mx-auto">
        {vehicles.length > 0 &&
          vehicles.map((vehicle) => (
            <div
              key={vehicle._id}
              className="p-4 sm:p-6 border border-gray-300 rounded-md shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {vehicle.name}
                </h3>
                <p className="text-gray-700">
                  Capacity: {vehicle.capacityKg} Kg
                </p>
                <p className="text-gray-700">Tyres: {vehicle.tyres}</p>
                <p className="text-gray-700">
                  Estimated Duration: {vehicle.estimatedRideDurationHours} hrs
                </p>
              </div>
              <button
                onClick={() => bookNow(vehicle)}
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
              >
                Book Now
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
