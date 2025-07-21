import express from "express";
import {
  addVehicle,
  getAvailableVehicles,
} from "../controllers/VehicleController.js";

const router = express.Router();

router.post("/api/vehicles", addVehicle);
router.get("/api/vehicles/available", getAvailableVehicles);

export default router;
