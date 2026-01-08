// services/chaldeanName.service.js

const { reduceToSingle } = require("./numerology.utils");

const chaldeanMap = {
  1: "AIJQY",
  2: "BKR",
  3: "CGLS",
  4: "DMT",
  5: "EHNX",
  6: "UVW",
  7: "OZ",
  8: "FP"
};

function getNameNumber(name) {
  let sum = 0;
  name = name.toUpperCase().replace(/[^A-Z]/g, "");

  for (let ch of name) {
    for (let num in chaldeanMap) {
      if (chaldeanMap[num].includes(ch)) {
        sum += Number(num);
        break;
      }
    }
  }

  return reduceToSingle(sum);
}

module.exports = {
  getNameNumber
};
