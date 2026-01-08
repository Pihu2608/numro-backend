const mongoose = require("mongoose");
require("dotenv").config();

const NumerologyProfile = require("./models/NumerologyProfile");
const PaidReport = require("./models/PaidReport");

mongoose.connect(process.env.MONGO_URI)
.then(async () => {
  console.log("Mongo connected");

  const profile = await NumerologyProfile.create({
    name: "Test User",
    dob: "1995-05-01",
    moolank: 1,
    bhagyank: 3,
    nameNumber: 5
  });

  const report = await PaidReport.create({
    profileId: profile._id,
    orderId: "order_test_001",
    paymentId: "pay_test_001",
    signature: "test_signature",
    amount: 199,
    status: "PAID"
  });

  console.log("✅ Test data created");
  console.log("Profile ID:", profile._id.toString());
  console.log("Order ID:", report.orderId);

  process.exit();
})
.catch(err => console.log(err));
