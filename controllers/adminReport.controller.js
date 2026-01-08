const PaidReport = require("../models/PaidReport");

/* ===============================
   ALL PAID REPORTS
================================= */
exports.getAllPaidReports = async (req, res) => {
  try {
    const reports = await PaidReport.find()
      .populate("profileId")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reports.length,
      reports
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

/* ===============================
   SINGLE PAID REPORT
================================= */
exports.getPaidReportById = async (req, res) => {
  try {
    const report = await PaidReport.findById(req.params.id)
      .populate("profileId");

    if (!report) {
      return res.status(404).json({ success: false, message: "Report not found" });
    }

    res.json({ success: true, report });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

/* ===============================
   DASHBOARD STATS
================================= */
exports.getAdminStats = async (req, res) => {
  try {
    const totalReports = await PaidReport.countDocuments({ status: "PAID" });

    const totalAmount = await PaidReport.aggregate([
      { $match: { status: "PAID" } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayAmount = await PaidReport.aggregate([
      { $match: { status: "PAID", createdAt: { $gte: today } } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    res.json({
      success: true,
      stats: {
        totalReports,
        totalEarning: totalAmount[0]?.total || 0,
        todayEarning: todayAmount[0]?.total || 0
      }
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
