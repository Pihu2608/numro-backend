// services/numerology.utils.js

function reduceToSingle(num) {
  while (num > 9) {
    num = num
      .toString()
      .split("")
      .reduce((a, b) => a + Number(b), 0);
  }
  return num;
}

function sumDigits(str) {
  return str
    .replace(/[^0-9]/g, "")
    .split("")
    .reduce((a, b) => a + Number(b), 0);
}

module.exports = {
  reduceToSingle,
  sumDigits
};
