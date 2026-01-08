// services/compatibility.service.js

const compatibilityMatrix = {
  1: { best: [1,3,5], average: [2,4,6], challenging: [7,8,9] },
  2: { best: [2,4,6], average: [1,3,5], challenging: [7,8,9] },
  3: { best: [1,3,5], average: [2,6,9], challenging: [4,7,8] },
  4: { best: [2,6,8], average: [1,3,5], challenging: [7,9] },
  5: { best: [1,3,5], average: [2,6,9], challenging: [4,7,8] },
  6: { best: [2,4,6], average: [1,3,5], challenging: [7,8,9] },
  7: { best: [2,5,7], average: [1,3,6], challenging: [4,8,9] },
  8: { best: [4,6,8], average: [2,5], challenging: [1,3,7,9] },
  9: { best: [3,6,9], average: [1,2,5], challenging: [4,7,8] }
};

exports.checkCompatibility = (num1, num2) => {
  const data = compatibilityMatrix[num1];
  if (!data) return "unknown";

  if (data.best.includes(num2)) return "best";
  if (data.average.includes(num2)) return "average";
  if (data.challenging.includes(num2)) return "challenging";

  return "neutral";
};
