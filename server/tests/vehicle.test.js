import request from "supertest";
import app from "../app.js";
import Vehicle from "../models/vehicleModel.js";
import Booking from "../models/bookingModel.js";
import "../tests/setup.js";

describe("Vehicle Availability API", () => {
  it("should return available vehicles", async () => {
    const vehicle = await Vehicle.create({
      name: "Tata",
      capacityKg: 1000,
      tyres: 4,
    });

    const res = await request(app).get("/api/vehicles/available").query({
      capacityRequired: 500,
      fromPincode: "110001",
      toPincode: "110021",
      startTime: new Date().toISOString(),
    });

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.availableVehicles)).toBe(true);
    expect(res.body.availableVehicles.length).toBe(1);
    expect(res.body.availableVehicles[0].name).toBe("Tata");
  });

  it("should not return a booked vehicle for overlapping time", async () => {
    const vehicle = await Vehicle.create({
      name: "Mahindra",
      capacityKg: 800,
      tyres: 6,
    });

    const start = new Date();
    const end = new Date(start.getTime() + 2 * 60 * 60 * 1000); 

    await Booking.create({
      vehicleId: vehicle._id,
      fromPincode: "110001",
      toPincode: "110021",
      startTime: start,
      endTime: end,
      customerId: "user1",
    });

    const res = await request(app).get("/api/vehicles/available").query({
      capacityRequired: 600,
      fromPincode: "110001",
      toPincode: "110021",
      startTime: new Date().toISOString(),
    });

    expect(res.body.availableVehicles.length).toBe(0);
  });
});
