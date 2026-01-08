const PDFDocument = require("pdfkit");
const path = require("path");
const fs = require("fs");
const QRCode = require("qrcode");

function generateReportPDF(report) {
  return new Promise(async (resolve) => {

    const p = report.profileId || {};
    const pr = report.predictions || {};

    const pdfPassword = p.dob ? String(p.dob) : "numro123";

    const doc = new PDFDocument({
      size: "A4",
      margin: 40,
      userPassword: pdfPassword,
      ownerPassword: pdfPassword,
      permissions: {
        printing: "highResolution",
        copying: false,
        modifying: false
      }
    });

    const buffers = [];
    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => resolve(Buffer.concat(buffers)));

    /* =================================================
       🌟 COVER PAGE
    ================================================= */
    drawCoverPage(doc, p, report);

    doc.addPage();

    /* =================================================
       📄 REPORT PAGE
    ================================================= */

    const watermarkText = `NUMRO – ${p.name || "CONFIDENTIAL"}`;
    addWatermark(doc, watermarkText);

    /* ================= QR VERIFY ================= */

    const verifyUrl = `${process.env.APP_URL || "http://localhost:5000"}/verify?orderId=${report.orderId}`;
    let qrImage;
    try {
      qrImage = await QRCode.toDataURL(verifyUrl);
    } catch (e) {
      console.log("QR generate error:", e.message);
    }

    const logoPath = path.join(__dirname, "../assets/logo.png");
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, 40, 30, { width: 70 });
    }

    doc.fontSize(22).fillColor("#4f46e5").text("NUMRO", 130, 40);
    doc.fontSize(12).fillColor("#374151").text("पेशेवर अंक ज्योतिष रिपोर्ट", 130, 68);
    doc.moveDown(3);
    line(doc);

    section(doc, "व्यक्तिगत विवरण");
    keyValue(doc, "नाम", p.name || "N/A");
    keyValue(doc, "जन्म तिथि", p.dob || "N/A");
    keyValue(doc, "Order ID", report.orderId);
    keyValue(doc, "भुगतान राशि", "₹" + report.amount);
    doc.moveDown();

    if (pr.moolank) {
      section(doc, `मूलांक (${pr.moolank.number}) – ${pr.moolank.title}`);
      para(doc, pr.moolank.nature);
      para(doc, "ताकत: " + pr.moolank.strengths);
      para(doc, "कमज़ोरी: " + pr.moolank.weaknesses);
      doc.moveDown();
    }

    if (pr.bhagyank) {
      section(doc, `भाग्यांक (${pr.bhagyank.number}) – ${pr.bhagyank.title}`);
      para(doc, pr.bhagyank.nature);
      para(doc, "ताकत: " + pr.bhagyank.strengths);
      para(doc, "कमज़ोरी: " + pr.bhagyank.weaknesses);
      doc.moveDown();
    }

    section(doc, "जीवन से जुड़े संकेत");
    if (pr.career) para(doc, "करियर: " + pr.career);
    if (pr.finance) para(doc, "धन: " + pr.finance);
    if (pr.relationship) para(doc, "संबंध: " + pr.relationship);
    if (pr.health) para(doc, "स्वास्थ्य: " + pr.health);
    doc.moveDown();

    section(doc, "शुभ तत्व");
    if (pr.luckyNumber) keyValue(doc, "शुभ अंक", pr.luckyNumber);
    if (pr.luckyColor) keyValue(doc, "शुभ रंग", pr.luckyColor);
    if (pr.luckyDay) keyValue(doc, "शुभ दिन", pr.luckyDay);
    doc.moveDown();

    if (pr.remedy) {
      section(doc, "उपाय");
      para(doc, pr.remedy);
      doc.moveDown();
    }

    // ✅ QR PRINT BEFORE FOOTER
    if (qrImage) {
      doc.image(qrImage, 430, doc.y - 20, { width: 90 });
      doc.fontSize(9).fillColor("#374151")
        .text("Scan to verify report", 430, doc.y + 75, { width: 100, align: "center" });
    }

    line(doc);
    doc.fontSize(9).fillColor("#6b7280")
      .text("NUMRO द्वारा जनरेट की गई गोपनीय पेड रिपोर्ट", { align: "center" });

    doc.end();
  });
}

/* ================= COVER PAGE ================= */

function drawCoverPage(doc, p, report) {
  const { width, height } = doc.page;
  const bgPath = path.join(__dirname, "../assets/cover-bg.jpg");

  if (fs.existsSync(bgPath)) {
    doc.image(bgPath, 0, 0, { width, height });
  } else {
    doc.rect(0, 0, width, height).fill("#4f46e5");
  }

  doc.rect(0, 0, width, height)
     .fillOpacity(0.55)
     .fill("#000000");

  doc.fillOpacity(1);
  doc.fillColor("white");

  doc.moveDown(6);
  doc.fontSize(36).text("NUMRO", { align: "center" });
  doc.moveDown(0.3);
  doc.fontSize(18).text("पेशेवर अंक ज्योतिष रिपोर्ट", { align: "center" });

  doc.moveDown(2);
  doc.fontSize(24).text(p.name || "Customer", { align: "center" });
  doc.fontSize(14).text("जन्म तिथि: " + (p.dob || "N/A"), { align: "center" });

  doc.moveDown(1.5);
  doc.fontSize(12).text("Order ID: " + report.orderId, { align: "center" });

  doc.fontSize(11)
     .opacity(0.8)
     .text("यह रिपोर्ट पूरी तरह गोपनीय है", 0, height - 100, { align: "center" });

  doc.opacity(1);
}

/* ================= HELPERS ================= */

function addWatermark(doc, text) {
  const { width, height } = doc.page;
  doc.save();
  doc.rotate(-30, { origin: [width / 2, height / 2] });
  doc.fontSize(50).fillColor("#e5e7eb").opacity(0.22)
     .text(text, width / 6, height / 2, { align: "center", width: width });
  doc.restore();
}

function section(doc, text) {
  doc.fontSize(14).fillColor("#4f46e5").text(text);
  doc.moveDown(0.3);
  line(doc);
  doc.moveDown(0.7);
}

function keyValue(doc, key, value) {
  doc.fontSize(11).fillColor("#111827").text(key + ": ", { continued: true })
     .fillColor("#374151").text(value);
}

function para(doc, text) {
  if (!text) return;
  doc.fontSize(11).fillColor("#111827").text(text, { lineGap: 3 });
}

function line(doc) {
  doc.moveTo(40, doc.y).lineTo(555, doc.y).strokeColor("#e5e7eb").stroke();
}

module.exports = generateReportPDF;
