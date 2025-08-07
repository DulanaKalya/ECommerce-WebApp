const express = require('express');
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

if (!process.env.db_url) {
  console.error("❌ Missing DB connection string (db_url) in .env");
  process.exit(1);
}

mongoose
  .connect(process.env.db_url)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((error) => console.log('❌ DB Error:', error));

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());

app.listen(PORT, () => console.log(`🚀 Server is running on port ${PORT}`));
