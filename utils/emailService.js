const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendReportEmail(to, name, pdfBuffer) {
  await transporter.sendMail({
    from: `"Numro Reports" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Your Numro Paid Report",
    html: `
      <div style="font-family:Arial;padding:10px;">
        <h2>🔮 Hello ${name || "User"},</h2>
        <p>Your paid numerology report is ready.</p>
        <p>Please find your attached PDF report.</p>
        <br>
        <p>Regards,<br><b>Numro Team</b></p>
      </div>
    `,
    attachments: [
      {
        filename: "numro-report.pdf",
        content: pdfBuffer,
      },
    ],
  });
}

module.exports = { sendReportEmail };
