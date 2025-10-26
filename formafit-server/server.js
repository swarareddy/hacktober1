const express = require("express");
const cors = require("cors");
// const mongoose = require('mongoose'); // We will uncomment this in the next step!

// Initialize the app
const app = express();
const port = 3001; // We'll run the backend on a different port

// --- Middleware ---
// Allows our server to accept JSON data in requests
app.use(express.json());
// Allows our React frontend (running on port 5173) to talk to this server
app.use(cors());

// --- Database (Start with a simple in-memory "fake" DB) ---
// This array will act as our database until we connect Mongo
let dbStats = [
  // Example of what the data will look like
  // { id: 1, date: '2025-10-25', sleep: 7, stress: 3, hrv: 55, soreness: 2 },
  // { id: 2, date: '2025-10-26', sleep: 8, stress: 2, hrv: 60, soreness: 1 }
];

/*
// --- Mongoose / MongoDB Setup (For the NEXT step) ---

// This is the data structure for our stats
const dailyStatsSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  sleep: { type: Number, required: true },
  stress: { type: Number, required: true, min: 1, max: 10 },
  hrv: { type: Number },
  soreness: { type: Number, required: true, min: 1, max: 10 },
  // We'll add a user ID later to link stats to a user
  // userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

// This is the "model" we use to interact with the "dailystats" collection in Mongo
const DailyStats = mongoose.model('DailyStats', dailyStatsSchema);

// This is where you'd put your connection string from MongoDB Atlas
const MONGO_URI = 'YOUR_MONGODB_CONNECTION_STRING_GOES_HERE';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));
*/

// --- API Endpoints (Routes) ---

// A simple test route
app.get("/api", (req, res) => {
  res.json({ message: "Hello from the FormaFit backend!" });
});

/**
 * @route   GET /api/stats
 * @desc    Get all logged daily stats
 * @access  Public (for now)
 */
app.get("/api/stats", async (req, res) => {
  try {
    // --- FAKE DB LOGIC ---
    // When we use Mongo, this will be:
    // const stats = await DailyStats.find();
    const stats = dbStats;

    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: "Server error while fetching stats" });
  }
});

/**
 * @route   POST /api/stats
 * @desc    Log new daily stats
 * @access  Public (for now)
 */
app.post("/api/stats", async (req, res) => {
  try {
    // Get the data from the request body (sent by React)
    const { sleep, stress, hrv, soreness } = req.body;

    // Basic validation
    if (!sleep || !stress || !soreness) {
      return res
        .status(400)
        .json({ error: "Missing required fields: sleep, stress, soreness" });
    }

    // --- FAKE DB LOGIC ---
    const newStat = {
      id: dbStats.length + 1,
      date: new Date().toISOString(),
      sleep: Number(sleep),
      stress: Number(stress),
      hrv: Number(hrv),
      soreness: Number(soreness),
    };
    dbStats.push(newStat);

    // When we use Mongo, this will be:
    // const newStat = new DailyStats({ sleep, stress, hrv, soreness });
    // await newStat.save();

    res.status(201).json(newStat); // Send the new stat back as confirmation
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while logging stats" });
  }
});

// --- Start the Server ---
app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
