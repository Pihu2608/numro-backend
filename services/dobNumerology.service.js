// services/dobNumerology.service.js

const { reduceToSingle, sumDigits } = require("./numerology.utils");

function getMoolank(dob) {
  const day = Number(dob.split("-")[2]);
  return reduceToSingle(day);
}

function getBhagyank(dob) {
  const total = sumDigits(dob);
  return reduceToSingle(total);
}

module.exports = {
  getMoolank,
  getBhagyank
};
