import Vehicle from "../models/vehicleModel.js";
import Booking from "../models/bookingModel.js";
import { calculateRideDuration } from "../utils/rideDuration.js";

export const addVehicle = async (req, res) => {
  try {
    const { name, capacityKg, tyres } = req.body;

    if (!name || !capacityKg || !tyres) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const vehicle = new Vehicle({ name, capacityKg, tyres });

    await vehicle.save();
    console.log("vehicle saved", vehicle);
    res
      .status(201)
      .json({ success: true, message: "Vehicle added successfully", vehicle });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message || "Internal Server Error !",
    });
  }
};

export const getAvailableVehicles = async (req, res) => {
  try {
    const { capacityRequired, fromPincode, toPincode, startTime } = req.query;

    if (!capacityRequired || !fromPincode || !toPincode || !startTime) {
      return res.status(400).json({ message: "Missing query parameters" });
    }

    const duration = calculateRideDuration(fromPincode, toPincode);
    const start = new Date(startTime);
    const end = new Date(start.getTime() + duration * 60 * 60 * 1000);

    const candidates = await Vehicle.find({
      capacityKg: { $gte: capacityRequired },
    });

    const availableVehicles = [];

    for (let vehicle of candidates) {
      const conflict = await Booking.findOne({
        vehicleId: vehicle._id,
        $or: [{ startTime: { $lt: end }, endTime: { $gt: start } }],
      });
      if (!conflict) {
        availableVehicles.push({
          ...vehicle.toObject(),
          estimatedRideDurationHours: duration,
        });
      }
    }

    res
      .status(200)
      .json({ success: true, message: "Vehicle found", availableVehicles });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message || "Internal Server Error !",
    });
  }
};
