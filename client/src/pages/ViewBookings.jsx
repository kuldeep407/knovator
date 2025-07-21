import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ViewBookings = () => {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_APP_BACKEND_URL}/api/bookings`);
      if (data.success) {
        setBookings(data.bookings);
      } else {
        toast.error("Failed to fetch bookings");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  const cancelBooking = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_APP_BACKEND_URL}/api/bookings/${id}`);
      toast.success("Booking cancelled");
      setBookings(bookings.filter((b) => b._id !== id));
    } catch (err) {
      toast.error("Failed to cancel booking");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

return (
  <div className="max-w-4xl mx-auto p-6 bg-white rounded-sm shadow my-10 py-12">
    <h2 className="text-xl font-semibold mb-6 text-center text-gray-800">My Bookings</h2>
    {bookings.length === 0 ? (
      <p className="text-center text-gray-500">No bookings found.</p>
    ) : (
      <div className="space-y-6">
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="p-4 border border-gray-300 rounded-sm shadow-sm bg-gray-50"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
              <h3 className="text-lg font-semibold text-gray-800">
                Vehicle: {booking.vehicleId?.name}
              </h3>
              <button
                onClick={() => cancelBooking(booking._id)}
                className="mt-2 md:mt-0 bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
              >
                Cancel Booking
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
              <div>
                <p className="font-medium">From Pincode</p>
                <p>{booking.fromPincode}</p>
              </div>
              <div>
                <p className="font-medium">To Pincode</p>
                <p>{booking.toPincode}</p>
              </div>
              <div>
                <p className="font-medium">Start Time</p>
                <p>{new Date(booking.startTime).toLocaleString()}</p>
              </div>
              <div>
                <p className="font-medium">End Time</p>
                <p>{new Date(booking.endTime).toLocaleString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

};

export default ViewBookings;
