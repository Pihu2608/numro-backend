const PDFDocument = require("pdfkit");

exports.generateNumerologyPDF = (reportData) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: "A4", margin: 40 });
      const buffers = [];

      doc.on("data", buffers.push.bind(buffers));
      doc.on("end", () => resolve(Buffer.concat(buffers)));

      const { profile, timeNumbers, predictions, verdict } = reportData;

      // ===== TITLE =====
      doc.fontSize(20).text("NUMEROLOGY REPORT", { align: "center" });
      doc.moveDown();

      // ===== PROFILE =====
      doc.fontSize(14).text("Profile Details");
      doc.fontSize(11).text(`Name: ${profile.name}`);
      doc.text(`Date of Birth: ${profile.dob}`);
      doc.moveDown();

      // ===== CORE NUMBERS =====
      doc.fontSize(14).text("Core Numbers");
      doc.fontSize(11)
        .text(`Moolank: ${profile.moolank}`)
        .text(`Bhagyank: ${profile.bhagyank}`)
        .text(`Name Number: ${profile.nameNumber}`);
      doc.moveDown();

      // ===== TIME NUMBERS =====
      doc.fontSize(14).text("Personal Time Numbers");
      doc.fontSize(11)
        .text(`Personal Year: ${timeNumbers.personalYear}`)
        .text(`Personal Month: ${timeNumbers.personalMonth}`)
        .text(`Personal Day: ${timeNumbers.personalDay}`)
        .text(`Personal Hour: ${timeNumbers.personalHour}`);
      doc.moveDown();

      // ===== TODAY GUIDANCE =====
      doc.fontSize(14).text("Today's Guidance");
      doc.fontSize(11)
        .text(`Number: ${predictions.today?.number || ""}`)
        .text(`Title: ${predictions.today?.title || ""}`)
        .text(`Nature: ${predictions.today?.nature || ""}`)
        .text(`Guidance: ${predictions.today?.dailyGuidance || ""}`);

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};
