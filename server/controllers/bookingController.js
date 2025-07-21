import Booking from "../models/bookingModel.js";
import Vehicle from "../models/vehicleModel.js";
import { calculateRideDuration } from "../utils/rideDuration.js";

export const bookVehicle = async (req, res) => {
  try {
    const { vehicleId, fromPincode, toPincode, startTime, customerId } =
      req.body;
    if (!vehicleId || !fromPincode || !toPincode || !startTime || !customerId) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle)
      return res.status(404).json({ message: "Vehicle not found." });

    const duration = calculateRideDuration(fromPincode, toPincode);

    const start = new Date(startTime);

    const end = new Date(start.getTime() + duration * 60 * 60 * 1000);

    const conflict = await Booking.findOne({
      vehicleId,
      $or: [{ startTime: { $lt: end }, endTime: { $gt: start } }],
    });

    if (conflict) {
      return res
        .status(409)
        .json({ message: "Vehicle already booked in this time slot." });
    }

    const booking = new Booking({
      vehicleId,
      fromPincode,
      toPincode,
      startTime: start,
      endTime: end,
      customerId,
    });

    await booking.save();

    res.status(201).json({
      success: true,
      message: "Vehicle Booking done successfully",
      booking,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message || "Internal Server Error !",
    });
  }
};

export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("vehicleId");

    if (bookings.length == 0) {
      return res
        .status(404)
        .json({ success: false, message: "No booking found." });
    }

    res
      .status(200)
      .json({ success: true, message: "Bookings fetched", bookings });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message || "Internal Server Error !",
    });
  }
};

export const deleteBooking = async (req, res) => {
  const { id } = req.params;
  try {
    const booking = await Booking.findByIdAndDelete(id);
    if (!booking) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Booking cancelled successfully" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message || "Internal Server Error !",
    });
  }
};
