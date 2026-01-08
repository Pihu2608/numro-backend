const mongoose = require("mongoose");

const paidReportSchema = new mongoose.Schema({

  // 🔗 Profile link
  profileId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "NumerologyProfile"   // ⚠️ yahin change (BirthProfile ❌ nahi)
  },

  // 💳 Payment info
  orderId: { type: String, unique: true },
  paymentId: String,
  signature: String,
  amount: Number,

  status: {
    type: String,
    enum: ["CREATED", "PAID", "FAILED", "COMPLETED"],
    default: "CREATED"
  },

  // 🔐 Security
  accessToken: String,
  accessCount: { type: Number, default: 0 },
  lastAccessAt: Date,
  isLocked: { type: Boolean, default: false },

  // 📧📱 Automation & marketing system
  freeReportSent: { type: Boolean, default: false },   // free report gaya ya nahi
  deliveryDone: { type: Boolean, default: false },     // paid report delivered or not
  followupStage: { type: Number, default: 0 },         // 0 none, 1 value, 2 reminder, 3 proof
  lastMessageAt: { type: Date },                        // last whatsapp/email kab gaya
  paidAt: { type: Date },                               // payment time

  // 📝 Admin editable report
  reportTitle: String,
  reportText: String,

  // ⏰ System
  createdAt: { type: Date, default: Date.now }

});

module.exports = mongoose.model("PaidReport", paidReportSchema);
