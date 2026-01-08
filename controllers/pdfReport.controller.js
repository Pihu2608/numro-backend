const { generateNumerologyPDF } = require("../services/pdfReport.service");
const { getNumerologyReport } = require("./numerologyReport.controller");
const PaidReport = require("../models/PaidReport");

exports.downloadNumerologyPDF = async (req, res) => {
  try {
    // 🔐 STEP 1 — CHECK PAYMENT
    const paid = await PaidReport.findOne({
      profileId: req.params.id,
      status: "PAID"
    });

    if (!paid) {
      return res.status(403).json({
        success: false,
        message: "Payment required to download report"
      });
    }

    let reportData;

    // ✅ fake response to capture JSON safely
    const fakeRes = {
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(data) {
        reportData = data;
      }
    };

    // 🔄 STEP 2 — GET FULL NUMEROLOGY REPORT
    await getNumerologyReport(
      { params: { id: req.params.id } },
      fakeRes
    );

    if (!reportData || !reportData.success) {
      return res.status(404).json({ message: "Profile not found" });
    }

    // 📄 STEP 3 — GENERATE PDF
    const pdfBuffer = await generateNumerologyPDF(reportData);

    // 📤 STEP 4 — SEND PDF
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=numerology-report.pdf"
    );

    res.send(pdfBuffer);

  } catch (err) {
    console.error("PDF ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};
