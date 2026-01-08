const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("../models/Admin");

mongoose.connect(process.env.MONGO_URI);

async function reset(){
  const hash = await bcrypt.hash("123456", 10);

  const admin = await Admin.findOneAndUpdate(
    { email: "admin@numro.com" },
    { password: hash },
    { new: true }
  );

  if(!admin){
    console.log("❌ Admin not found");
  } else {
    console.log("✅ Password reset done for admin@numro.com");
  }

  process.exit();
}

reset();
