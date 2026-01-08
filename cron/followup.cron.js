const cron = require("node-cron");
const PaidReport = require("../models/PaidReport");
const { sendWhatsApp } = require("../services/whatsapp.service");

// ⏰ Har 6 ghante
cron.schedule("0 */6 * * *", async () => {
  try {
    console.log("📢 [CRON] Running followup engine...");

    const reports = await PaidReport.find({ status: "PAID" }).populate("profileId");

    for (let r of reports) {
      if (!r.profileId?.phone) continue;

      // Day 1 - value
      if (r.followupStage === 0) {
        await sendWhatsApp(r.profileId.phone,
          `✨ Hope you loved your NUMRO report.\n\nWould you like *daily lucky numbers & remedies* on WhatsApp? 🔮`
        );
        r.followupStage = 1;
      }

      // Day 3 - reminder
      else if (r.followupStage === 1) {
        await sendWhatsApp(r.profileId.phone,
          `🙏 Just checking in...\nYour numbers change every day. Would you like daily numerology alerts?`
        );
        r.followupStage = 2;
      }

      // Day 7 - proof + upsell
      else if (r.followupStage === 2) {
        await sendWhatsApp(r.profileId.phone,
          `🔥 Many users are seeing positive results from their reports.\n\nReply *YES* to activate daily guidance.`
        );
        r.followupStage = 3;
      }

      r.lastMessageAt = new Date();
      await r.save();
    }

  } catch (err) {
    console.log("❌ FOLLOWUP CRON ERROR:", err.message);
  }
});
