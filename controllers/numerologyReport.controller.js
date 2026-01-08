const NumerologyProfile = require("../models/NumerologyProfile");
const { getPrediction } = require("../services/prediction.service");
const {
  getPersonalYear,
  getPersonalMonth,
  getPersonalDay,
  getPersonalHour
} = require("../services/cycle.service");

// 🔮 UNIVERSAL REPORT (APP + WEB BOTH)
exports.getNumerologyReport = async (req, res) => {
  try {
    let profile;
    let dob;

    // 👉 FROM APP (POST /api/numerology/report)
    if (req.body.name && req.body.dob) {
      const { name, dob: bodyDob, place } = req.body;

      // temporary in-memory profile (DB save mandatory nahi)
      profile = {
        name,
        dob: new Date(bodyDob),
        place,
        moolank: req.body.moolank,     // optional
        bhagyank: req.body.bhagyank,   // optional
        nameNumber: req.body.nameNumber // optional
      };

      dob = new Date(bodyDob);
    }

    // 👉 FROM OLD SYSTEM (GET /api/numerology/report/:id)
    else if (req.params.id) {
      const dbProfile = await NumerologyProfile.findById(req.params.id);

      if (!dbProfile) {
        return res.status(404).json({
          success: false,
          message: "Profile not found"
        });
      }

      profile = dbProfile;
      dob = dbProfile.dob;
    } 
    
    else {
      return res.status(400).json({
        success: false,
        message: "Invalid request"
      });
    }

    // 🔢 TIME CYCLE NUMBERS
    const personalYear = getPersonalYear(dob);
    const personalMonth = getPersonalMonth(personalYear);
    const personalDay = getPersonalDay(personalMonth);
    const personalHour = getPersonalHour(personalDay);

    return res.json({
      success: true,
      profile,
      timeNumbers: {
        personalYear,
        personalMonth,
        personalDay,
        personalHour
      },
      predictions: {
        moolank: profile.moolank ? getPrediction(profile.moolank) : null,
        bhagyank: profile.bhagyank ? getPrediction(profile.bhagyank) : null,
        nameNumber: profile.nameNumber ? getPrediction(profile.nameNumber) : null,
        today: getPrediction(personalDay),
        currentHour: getPrediction(personalHour)
      }
    });

  } catch (err) {
    console.error("NUMEROLOGY REPORT ERROR:", err);
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};
