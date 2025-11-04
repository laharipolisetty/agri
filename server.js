const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// --- Middleware ---
app.use(cors({ origin: "*" }));       // allow all origins
app.use(bodyParser.json());

// --- API endpoint ---
app.post("/api/data", (req, res) => {
  const { moisture } = req.body; // get moisture

  console.log(`Received moisture: ${moisture}%`);

  res.status(200).json({
    message: "Data received successfully ✅",
    moisture: moisture,
  });
});

// --- Test route ---
app.get("/", (req, res) => {
  res.send("Smart Irrigation Backend is Running 🌱");
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
