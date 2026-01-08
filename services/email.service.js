const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendReportEmail({ to, name, orderId, pdfBuffer }) {
  return transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: "🔮 Your Numro Paid Report is Ready",
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6">
        <h2>Hello ${name || "Customer"},</h2>
        <p>Thank you for your payment. Your paid numerology report is ready.</p>
        <p><b>Order ID:</b> ${orderId}</p>
        <p>Your branded PDF report is attached with this email.</p>
        <br/>
        <p>Regards,<br/><b>Team Numro</b></p>
      </div>
    `,
    attachments: [
      {
        filename: "Numro-Report.pdf",
        content: pdfBuffer
      }
    ]
  });
}

module.exports = { sendReportEmail };
