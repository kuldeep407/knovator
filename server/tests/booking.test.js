import request from "supertest";
import app from "../app.js";
import Vehicle from "../models/vehicleModel.js";
import Booking from "../models/bookingModel.js";
import "../tests/setup.js";

describe("Booking API", () => {
  it("should create a new booking", async () => {
    const vehicle = await Vehicle.create({
      name: "Bolero",
      capacityKg: 1500,
      tyres: 6,
    });

    const res = await request(app).post("/api/bookings").send({
      vehicleId: vehicle._id,
      fromPincode: "282001",
      toPincode: "282020",
      startTime: new Date().toISOString(),
      customerId: "cust001",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.booking).toHaveProperty("_id");
    expect(res.body.booking.vehicleId).toBe(vehicle._id.toString());
  });

  it("should return conflict for overlapping booking", async () => {
    const vehicle = await Vehicle.create({
      name: "Force",
      capacityKg: 1200,
      tyres: 6,
    });

    const start = new Date();
    const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);

    await Booking.create({
      vehicleId: vehicle._id,
      fromPincode: "283001",
      toPincode: "283021",
      startTime: start,
      endTime: end,
      customerId: "cust001",
    });

    const res = await request(app).post("/api/bookings").send({
      vehicleId: vehicle._id,
      fromPincode: "283001",
      toPincode: "283021",
      startTime: start.toISOString(),
      customerId: "cust002",
    });

    expect(res.statusCode).toBe(409);
    expect(res.body.message).toMatch(/already booked/);
  });
});
