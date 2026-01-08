const NumerologyProfile = require("../models/NumerologyProfile");

const { checkCompatibility } = require("../services/compatibility.service");
const { calculateCareerIndex } = require("../services/careerIndex.service");
const { getGrowthIndicator } = require("../services/growthIndicator.service");

const { getNameNumber } = require("../services/chaldeanName.service");
const { getMoolank, getBhagyank } = require("../services/dobNumerology.service");
const {
  personalYear,
  personalMonth,
  personalDay,
  personalHour
} = require("../services/cycle.service");

const { getPrediction } = require("../services/prediction.service");

// CREATE PROFILE
exports.createProfile = async (req, res) => {
  try {
    const { name, dob } = req.body;

    const existing = await NumerologyProfile.findOne({ name, dob });
    if (existing) {
      return res.json({ success: true, message: "Profile already exists", profile: existing });
    }

    const profile = await NumerologyProfile.create({
      name,
      dob,
      moolank: getMoolank(dob),
      bhagyank: getBhagyank(dob),
      nameNumber: getNameNumber(name)
    });

    res.json({ success: true, profile });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// TODAY
exports.getTodayNumerology = async (req, res) => {
  try {
    const profile = await NumerologyProfile.findById(req.params.id);
    if (!profile) return res.status(404).json({ success: false, message: "Profile not found" });

    const now = new Date();

    res.json({
      success: true,
      result: {
        personalYear: personalYear(profile.dob, now.getFullYear()),
        personalMonth: personalMonth(profile.dob, now),
        personalDay: personalDay(profile.dob, now),
        personalHour: personalHour(profile.dob, now)
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// FULL REPORT
exports.getNumerologyReport = async (req, res) => {
  try {
    const profile = await NumerologyProfile.findById(req.params.id);
    if (!profile) return res.status(404).json({ success: false, message: "Profile not found" });

    const now = new Date();
    const day = personalDay(profile.dob, now);
    const hour = personalHour(profile.dob, now);

    const today = {
      personalYear: personalYear(profile.dob, now.getFullYear()),
      personalMonth: personalMonth(profile.dob, now),
      personalDay: day,
      personalHour: hour
    };

    const compatibility = {
      moolank_vs_day: checkCompatibility(profile.moolank, today.personalDay),
      name_vs_day: checkCompatibility(profile.nameNumber, today.personalDay),
      bhagyank_vs_day: checkCompatibility(profile.bhagyank, today.personalDay)
    };

    const careerIndex = calculateCareerIndex(profile, today);
    const growthIndicator = getGrowthIndicator(today);

    res.json({
      success: true,
      report: {
        profile,
        today,
        predictions: {
          moolank: getPrediction(profile.moolank),
          bhagyank: getPrediction(profile.bhagyank),
          nameNumber: getPrediction(profile.nameNumber),
          personalDay: getPrediction(day),
          personalHour: getPrediction(hour)
        },
        compatibility,
        careerIndex,
        growthIndicator,
        verdict:
          careerIndex.level === "Strong"
            ? "Good Phase"
            : careerIndex.level === "Weak"
            ? "Challenging Phase"
            : "Average Phase"
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
