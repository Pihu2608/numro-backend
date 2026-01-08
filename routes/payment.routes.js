const express = require("express");
const crypto = require("crypto");
const Razorpay = require("razorpay");
const router = express.Router();

const PaidReport = require("../models/PaidReport");
const NumerologyProfile = require("../models/NumerologyProfile");
const generateReportPDF = require("../utils/reportPdfGenerator");
const { sendReportEmail } = require("../services/email.service");

// ===============================
// 🔧 Razorpay instance
// ===============================
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY,
  key_secret: process.env.RAZORPAY_SECRET
});

// =====================================================
// ✅ CREATE ORDER
// POST /api/payment/create-order
// =====================================================
router.post("/create-order", async (req, res) => {
  try {
    const amount = 199; // ₹199

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: "numro_" + Date.now()
    });

    await PaidReport.create({
      orderId: order.id,
      amount,
      status: "CREATED"
    });

    res.json({
      success: true,
      order,
      key: process.env.RAZORPAY_KEY
    });

  } catch (err) {
    console.log("CREATE ORDER ERROR:", err);
    res.status(500).json({ success: false, message: "Create order failed" });
  }
});

// =====================================================
// ✅ VERIFY PAYMENT + GENERATE TOKEN + SEND EMAIL
// POST /api/payment/verify
// =====================================================
router.post("/verify", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: "Payment verification failed" });
    }

    const token = crypto.randomBytes(32).toString("hex");

    const paid = await PaidReport.findOneAndUpdate(
      { orderId: razorpay_order_id },
      {
        status: "PAID",
        paymentId: razorpay_payment_id,
        signature: razorpay_signature,
        accessToken: token
      },
      { new: true }
    );

    if (!paid) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    // 📧 Email
    try {
      const profile = await NumerologyProfile.findById(paid.profileId);
      if (profile?.email) {
        const pdfBuffer = await generateReportPDF(paid);

        await sendReportEmail({
          to: profile.email,
          name: profile.name,
          orderId: razorpay_order_id,
          pdfBuffer
        });
      }
    } catch (e) {
      console.log("Email error:", e.message);
    }

    res.json({
      success: true,
      message: "Payment verified",
      orderId: razorpay_order_id,
      token
    });

  } catch (err) {
    console.log("VERIFY ERROR:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
