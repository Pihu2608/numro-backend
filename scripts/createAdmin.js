const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("../models/Admin");

mongoose.connect(process.env.MONGO_URI);

async function createAdmin(){
  const hash = await bcrypt.hash("123456", 10);

  await Admin.create({
    email: "admin@numro.com",
    password: hash
  });

  console.log("✅ Admin created");
  process.exit();
}

createAdmin();
