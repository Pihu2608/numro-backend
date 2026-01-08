const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./models/Admin");

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    const email = "admin@numro.com";
    const plainPassword = "123456";

    const existing = await Admin.findOne({ email });
    if (existing) {
      console.log("⚠️ Admin already exists:", email);
      process.exit();
    }

    const hash = await bcrypt.hash(plainPassword, 10);

    await Admin.create({
      email,
      password: hash
    });

    console.log("🎉 ADMIN CREATED SUCCESSFULLY");
    console.log("👉 Email:", email);
    console.log("👉 Password:", plainPassword);

    process.exit();

  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit();
  }
}

createAdmin();
