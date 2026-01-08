const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= STATIC =================

// 👉 Public website
app.use(express.static(path.join(__dirname, "public")));

// 👉 Admin panel
app.use("/admin", express.static(path.join(__dirname, "admin")));

// ================= ROUTES =================

// 💳 Payment routes
app.use("/api/payment", require("./routes/payment.routes"));

// 🔐 Admin routes
app.use("/api/admin", require("./routes/admin.routes"));

// 👤 Customer secure report routes
app.use("/api/customer", require("./routes/customer.routes"));

// 🔮 Numerology / profile routes
app.use("/api/numerology", require("./routes/numerology.routes"));

// ================= TEST =================
app.get("/", (req, res) => {
  res.send("✅ Numro backend running...");
});

// ================= DATABASE =================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Mongo error:", err.message));

// ================= 🤖 CRON AUTOMATION =================
// (server start hote hi whatsapp + email + followup engine start ho jayega)
require("./cron/delivery.cron");
require("./cron/followup.cron");

// ================= SERVER =================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("🚀 Numro server running on port", PORT);
});
