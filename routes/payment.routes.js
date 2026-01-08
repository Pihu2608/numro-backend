const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/payment.controller");

router.post("/create-order", paymentController.createPaymentOrder);
router.post("/verify", paymentController.verifyPayment);

// dev only
router.get("/fake-paid/:id", paymentController.fakePaid);

module.exports = router;
