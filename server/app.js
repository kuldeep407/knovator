import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { connectDB } from "./config/db.js";
import bookingRoute from "./routes/bookingRoute.js";
import vehicleRoute from "./routes/vehicleRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

app.use(express.json());

app.use(bookingRoute);
app.use(vehicleRoute);

app.get("/", (req, res) => {
  console.log("Server is running...");
  res.send("WORKING");
});

if (process.env.NODE_ENV !== "test") {
  connectDB().then(() => {
    app.listen(PORT || 3000, () =>
      console.log(`Server running on port ${PORT || 3000}`)
    );
  });
}

export default app;
