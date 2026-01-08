// services/careerIndex.service.js

exports.calculateCareerIndex = (profile, today) => {
  let score = 50;

  if (profile.moolank === today.personalDay) score += 10;
  if (profile.bhagyank === today.personalDay) score += 10;
  if (profile.nameNumber === today.personalDay) score += 5;

  if (today.personalDay === 1 || today.personalDay === 5) score += 10;
  if (today.personalDay === 8) score -= 5;

  if (today.personalYear === 1 || today.personalYear === 3) score += 5;
  if (today.personalYear === 8) score -= 5;

  if (score > 100) score = 100;
  if (score < 0) score = 0;

  let level = "Average";
  if (score >= 75) level = "Strong";
  else if (score <= 40) level = "Weak";

  return { score, level };
};
