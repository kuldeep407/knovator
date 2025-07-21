import express from "express";
import {
  bookVehicle,
  deleteBooking,
  getBookings,
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/api/bookings", bookVehicle);
router.get("/api/bookings", getBookings);
router.delete("/api/bookings/:id", deleteBooking);

export default router;
