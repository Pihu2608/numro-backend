const { sendWhatsApp } = require("./whatsapp.service");
const { sendReportEmail } = require("./email.service");
const generateReportPDF = require("../utils/reportPdfGenerator");

exports.sendFreeWelcome = async (report, profile) => {
  await sendWhatsApp(profile.whatsapp, 
`🔮 Welcome ${profile.name}
Aapki free numerology report ready hai.

Unlock full report 👇
${process.env.FRONTEND_URL}/unlock?orderId=${report.orderId}`);
};

exports.sendValueMsg = async (profile) => {
  await sendWhatsApp(profile.whatsapp,
`✨ Sirf number jaanna kaafi nahi hota.
Life pattern full report me clear hota hai.

Unlock here 👇`);
};

exports.sendReminder = async (profile) => {
  await sendWhatsApp(profile.whatsapp,
`⏳ Reminder
Aapki detailed report abhi tak unlock nahi hui hai.`);
};

exports.sendSocialProof = async (profile) => {
  await sendWhatsApp(profile.whatsapp,
`📊 Logon ka experience:
“Mujhe pehli baar clarity mili.”

Unlock here 👇`);
};

exports.sendFinalDelivery = async (report, profile) => {
  const pdfBuffer = await generateReportPDF(report);

  await sendReportEmail({
    to: profile.email,
    name: profile.name,
    orderId: report.orderId,
    pdfBuffer
  });

  await sendWhatsApp(profile.whatsapp,
`📄 Aapki full numerology report ready hai.
PDF aapke email par bhej di gayi hai ✅`);
};
