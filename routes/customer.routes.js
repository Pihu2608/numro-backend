const express = require("express");
const router = express.Router();

const PaidReport = require("../models/PaidReport");
const NumerologyProfile = require("../models/NumerologyProfile");
const generateReportPDF = require("../utils/reportPdfGenerator");

/* ======================================
   🔐 CUSTOMER – VIEW FULL REPORT
   GET /api/customer/report
====================================== */
router.get("/report", async (req, res) => {
  try {
    const { orderId, dob } = req.query;

    if (!orderId || !dob) {
      return res.status(400).json({
        success: false,
        message: "Order ID and DOB required"
      });
    }

    const paid = await PaidReport.findOne({ orderId }).populate("profileId");

    if (!paid) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    // 🔒 Locked check
    if (paid.isLocked) {
      return res.status(403).json({
        success: false,
        message: "This report is locked by admin"
      });
    }

    const profile = await NumerologyProfile.findById(paid.profileId);

    if (!profile || profile.dob !== dob) {
      return res.status(401).json({
        success: false,
        message: "Invalid DOB"
      });
    }

    // 🔢 Access count
    paid.accessCount = (paid.accessCount || 0) + 1;
    await paid.save();

    res.json({
      success: true,
      report: paid
    });

  } catch (err) {
    console.log("CUSTOMER REPORT ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

/* ======================================
   📥 CUSTOMER – DOWNLOAD PDF
   GET /api/customer/report/pdf
====================================== */
router.get("/report/pdf", async (req, res) => {
  try {
    const { orderId, dob } = req.query;

    if (!orderId || !dob) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const paid = await PaidReport.findOne({ orderId }).populate("profileId");

    if (!paid) return res.status(404).json({ success: false, message: "Order not found" });

    if (paid.isLocked) {
      return res.status(403).json({ success: false, message: "Report locked" });
    }

    const profile = await NumerologyProfile.findById(paid.profileId);

    if (!profile || profile.dob !== dob) {
      return res.status(401).json({ success: false, message: "Invalid DOB" });
    }

    const pdfBuffer = await generateReportPDF(paid);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=numro-report.pdf"
    });

    res.send(pdfBuffer);

  } catch (err) {
    console.log("CUSTOMER PDF ERROR:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ======================================
   ✅ EXPORT
====================================== */
module.exports = router;
