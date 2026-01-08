const crypto = require("crypto");
const PaidReport = require("../models/PaidReport");
const { createOrder } = require("../services/payment.service");
const generateReportPDF = require("../utils/reportPdfGenerator");
const { sendReportEmail } = require("../utils/emailService");

/* ===============================
   CREATE PAYMENT ORDER
   POST /api/payment/create-order
================================= */
exports.createPaymentOrder = async (req, res) => {
  try {
    console.log("🔥 PAYMENT API HIT");
    console.log("BODY:", req.body);

    const { profileId, amount } = req.body;

    if (!profileId || !amount) {
      return res.status(400).json({
        success: false,
        message: "profileId and amount are required"
      });
    }

    const order = await createOrder(amount);

    console.log("✅ Razorpay order created:", order.id);

    const paidReport = await PaidReport.create({
      profileId,
      orderId: order.id,
      amount,
      status: "CREATED"
    });

    // ✅ ONLY ORDER CREATE RESPONSE
    return res.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      paidReportId: paidReport._id,
      key: process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY
    });

  } catch (err) {
    console.error("❌ PAYMENT CREATE ORDER ERROR:", err);
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


/* ===============================
   VERIFY PAYMENT (REAL)
   POST /api/payment/verify
================================= */
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment verification data missing"
      });
    }

    const sign = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSign = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_SECRET
      )
      .update(sign)
      .digest("hex");

    if (expectedSign !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Invalid signature"
      });
    }

    // ✅ MARK AS PAID
    const paidReport = await PaidReport.findOneAndUpdate(
      { orderId: razorpay_order_id },
      {
        paymentId: razorpay_payment_id,
        signature: razorpay_signature,
        status: "PAID"
      },
      { new: true }
    ).populate("profileId");

    if (!paidReport) {
      return res.status(404).json({
        success: false,
        message: "Report not found"
      });
    }

    // ================= AUTO PDF + AUTO EMAIL =================
    try {
      const pdfBuffer = await generateReportPDF(paidReport);

      if (paidReport.profileId?.email) {
        await sendReportEmail(
          paidReport.profileId.email,
          paidReport.profileId.name,
          pdfBuffer
        );
        console.log("📧 Report email sent to", paidReport.profileId.email);
      } else {
        console.log("⚠️ No email found, skipping email send");
      }

    } catch (mailErr) {
      console.error("❌ PDF/EMAIL ERROR:", mailErr.message);
    }
    // =========================================================

    // ✅ FINAL RESPONSE TO FLUTTER (UNLOCKED REPORT)
    return res.json({
      success: true,
      message: "Payment verified & report unlocked",
      report: paidReport
    });

  } catch (err) {
    console.error("❌ PAYMENT VERIFY ERROR:", err);
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


/* ===============================
   DEV ONLY — FAKE PAYMENT SUCCESS
   GET /api/payment/fake-paid/:id
================================= */
exports.fakePaid = async (req, res) => {
  try {
    const id = req.params.id.trim();

    console.log("🔍 FakePaid called for DB _id:", id);

    const report = await PaidReport.findByIdAndUpdate(
      id,
      {
        paymentId: "FAKE_" + Date.now(),
        signature: "FAKE_SIGNATURE",
        status: "PAID"
      },
      { new: true }
    ).populate("profileId");

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found"
      });
    }

    try {
      const pdfBuffer = await generateReportPDF(report);

      if (report.profileId?.email) {
        await sendReportEmail(
          report.profileId.email,
          report.profileId.name,
          pdfBuffer
        );
        console.log("📧 Fake report email sent");
      }
    } catch (mailErr) {
      console.error("❌ PDF/EMAIL ERROR:", mailErr.message);
    }

    res.json({
      success: true,
      message: "Payment marked PAID (DEV) & email sent",
      report
    });

  } catch (err) {
    console.error("❌ FAKE PAID ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
