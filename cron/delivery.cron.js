const cron = require("node-cron");
const PaidReport = require("../models/PaidReport");
const NumerologyProfile = require("../models/NumerologyProfile");
const generateReportPDF = require("../utils/reportPdfGenerator");
const { sendReportEmail } = require("../services/email.service");
const { sendWhatsApp } = require("../services/whatsapp.service");

// 🔁 Har 1 minute me check karega
cron.schedule("*/1 * * * *", async () => {
  try {
    console.log("🤖 [CRON] Checking paid reports for delivery...");

    const pending = await PaidReport.find({
      status: "PAID",
      deliveryDone: false
    }).populate("profileId");

    for (let r of pending) {
      const profile = r.profileId;
      if (!profile) continue;

      // 📄 Generate PDF
      const pdfBuffer = await generateReportPDF(profile);

      // 📧 Email
      if (profile.email) {
        await sendReportEmail({
          to: profile.email,
          name: profile.name,
          orderId: r.orderId,
          pdfBuffer
        });
      }

      // 📱 WhatsApp
      if (profile.phone) {
        await sendWhatsApp(
          profile.phone,
          `🔮 *NUMRO PERSONAL REPORT*\n\nHello ${profile.name},\n\nYour paid numerology report is ready.\n\n📄 PDF sent to your email.\n\nThank you for trusting NUMRO 🙏`
        );
      }

      // ✅ Mark delivered
      r.deliveryDone = true;
      r.paidAt = new Date();
      await r.save();

      console.log("✅ Delivered:", r.orderId);
    }

  } catch (err) {
    console.log("❌ CRON DELIVERY ERROR:", err.message);
  }
});
