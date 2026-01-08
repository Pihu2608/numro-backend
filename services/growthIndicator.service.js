// services/growthIndicator.service.js

exports.getGrowthIndicator = (today) => {
  if (today.personalDay === 1 || today.personalDay === 3 || today.personalDay === 5) {
    return {
      phase: "Growth",
      message: "आज नए काम शुरू करने और आगे बढ़ने के अच्छे संकेत हैं।"
    };
  }

  if (today.personalDay === 8 || today.personalDay === 7) {
    return {
      phase: "Struggle",
      message: "आज धैर्य रखें, रुकावटें आ सकती हैं।"
    };
  }

  return {
    phase: "Stable",
    message: "आज का दिन संतुलित रहेगा।"
  };
};
