const { getMeaning } = require("./meaningEngine.service");
const predictions = require("../data/numerologyPredictions");

/* ===============================
   DAILY GUIDANCE ENGINE
================================= */

function getDailyGuidance(number) {
  switch (number) {
    case 1: return "आज नेतृत्व करें, लेकिन अहंकार से बचें।";
    case 2: return "आज भावनाओं पर नियंत्रण रखें और शांति बनाए रखें।";
    case 3: return "आज सीखने और सलाह देने का अच्छा दिन है।";
    case 4: return "आज धैर्य रखें, कागज़ी काम और planning पर ध्यान दें।";
    case 5: return "आज communication और business के लिए अच्छा दिन है।";
    case 6: return "आज रिश्तों और comfort पर ध्यान दें।";
    case 7: return "आज आत्मचिंतन और research के लिए अच्छा दिन है।";
    case 8: return "आज मेहनत ज़्यादा करनी पड़ेगी, परिणाम धीरे मिलेंगे।";
    case 9: return "आज energy high रहेगी, गुस्से पर नियंत्रण रखें।";
    default: return "आज संतुलन बनाए रखें।";
  }
}

/* ===============================
   MAIN PREDICTION ENGINE
================================= */

exports.getPrediction = (number) => {
  const meaning = getMeaning(number);
  const basePrediction = predictions[number];

  if (!meaning && !basePrediction) return null;

  return {
    number,

    // from meaning engine
    ...(meaning || {}),

    // from static numerology data
    ...(basePrediction || {}),

    // dynamic daily message
    dailyGuidance: getDailyGuidance(number)
  };
};
