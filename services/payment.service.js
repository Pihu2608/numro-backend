const Razorpay = require("razorpay");

// 🔐 Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

/* ===============================
   CREATE RAZORPAY ORDER
================================= */
exports.createOrder = async (amount) => {
  try {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      throw new Error("Razorpay keys missing in .env file");
    }

    const order = await razorpay.orders.create({
      amount: amount * 100, // rupees → paise
      currency: "INR",
      receipt: "numro_report_" + Date.now()
    });

    return order;

  } catch (err) {
    console.error("RAZORPAY SERVICE ERROR:", err);
    throw err;
  }
};
