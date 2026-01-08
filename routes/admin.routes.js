const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateReportPDF = require("../utils/reportPdfGenerator");

const Admin = require("../models/Admin");
const PaidReport = require("../models/PaidReport");
const adminAuth = require("../middlewares/adminAuth");

/* =================================================
   🔐 ADMIN LOGIN
================================================== */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET || "numro_secret",
      { expiresIn: "7d" }
    );

    res.json({ success: true, token });

  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* =================================================
   📊 DASHBOARD
================================================== */
router.get("/dashboard", adminAuth, async (req, res) => {
  try {
    const totalReports = await PaidReport.countDocuments();

    const totalRevenue = await PaidReport.aggregate([
      { $match: { status: "PAID" } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const latest = await PaidReport.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate("profileId");

    res.json({
      success: true,
      totalReports,
      totalRevenue: totalRevenue[0]?.total || 0,
      latest
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* =================================================
   📄 PAID REPORTS
================================================== */
router.get("/paid-reports", adminAuth, async (req, res) => {
  try {
    const reports = await PaidReport.find()
      .populate("profileId")
      .sort({ createdAt: -1 });

    res.json({ success: true, reports });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* =================================================
   📥 DOWNLOAD PDF
================================================== */
router.get("/paid-reports/:id/pdf", adminAuth, async (req, res) => {
  try {
    const report = await PaidReport.findById(req.params.id).populate("profileId");
    if (!report) return res.status(404).json({ success: false, message: "Report not found" });

    const pdfBuffer = await generateReportPDF(report);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=numro-report.pdf"
    });

    res.send(pdfBuffer);

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* =================================================
   ✅ EXPORT ROUTER (VERY IMPORTANT)
================================================== */
module.exports = router;
