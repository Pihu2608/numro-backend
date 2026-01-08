const express = require("express");
const router = express.Router();

const numerologyController = require("../controllers/numerology.controller");
const { getNumerologyReport } = require("../controllers/numerologyReport.controller");
const { downloadNumerologyPDF } = require("../controllers/pdfReport.controller");

// TEST
router.get("/test", (req, res) => {
  res.json({ success: true, message: "Numerology route working" });
});

// CREATE PROFILE
router.post("/profile", numerologyController.createProfile);

// 🔮 FULL REPORT DIRECT (FROM APP: name + dob)
router.post("/report", getNumerologyReport);

// TODAY
router.get("/today/:id", numerologyController.getTodayNumerology);

// FULL REPORT JSON (BY PROFILE ID)
router.get("/report/:id", getNumerologyReport);

// 🔥 PDF DOWNLOAD ROUTE
router.get("/report/:id/pdf", downloadNumerologyPDF);

module.exports = router;
