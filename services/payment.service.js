const Razorpay = require("razorpay");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY,
  key_secret: process.env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_SECRET,
});

exports.createOrder = async (amount) => {
  return await razorpay.orders.create({
    amount: amount * 100, // rupees → paise
    currency: "INR",
    receipt: "numro_" + Date.now(),
  });
};
