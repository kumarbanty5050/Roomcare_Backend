const express = require("express");
const cors = require("cors");
const routes = require("./routes");
const { sequelize } = require("./models");
require("dotenv").config();

const app = express();

/* =======================
   CORS CONFIG (IMPORTANT)
======================= */
app.use(
  cors({
    origin: process.env.ORIGIN_FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

/* =======================
   MIDDLEWARES
======================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =======================
   ROUTES
======================= */
app.use("/api", routes);

/* =======================
   GLOBAL ERROR HANDLER
   (Prevents server crash)
======================= */
app.use((err, req, res, next) => {
  console.error("🔥 Backend Error:", err);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

/* =======================
   DB SYNC
======================= */
sequelize
  .sync({ alter: true })
  .then(() => console.log("✅ PostgreSQL Database connected successfully"))
  .catch(console.error);

module.exports = app;
