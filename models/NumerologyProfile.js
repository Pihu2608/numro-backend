const mongoose = require("mongoose");

const numerologyProfileSchema = new mongoose.Schema({
  name: { type: String, required: true },

  email: { type: String },

  phone: { type: String },   // ✅ WhatsApp number

  dob: { type: String, required: true },

  tob: { type: String },

  place: { type: String },

  numerology: { type: Object },   // ✅ this line was breaking earlier

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("NumerologyProfile", numerologyProfileSchema);
