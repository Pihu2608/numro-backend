function singleDigit(num) {
  while (num > 9) {
    num = num
      .toString()
      .split("")
      .reduce((a, b) => a + Number(b), 0);
  }
  return num;
}

exports.getPersonalYear = (dob, date = new Date()) => {
  const d = new Date(dob);
  const total = d.getDate() + (date.getMonth() + 1) + date.getFullYear();
  return singleDigit(total);
};

exports.getPersonalMonth = (personalYear, date = new Date()) => {
  return singleDigit(personalYear + (date.getMonth() + 1));
};

exports.getPersonalDay = (personalMonth, date = new Date()) => {
  return singleDigit(personalMonth + date.getDate());
};

exports.getPersonalHour = (personalDay, date = new Date()) => {
  return singleDigit(personalDay + date.getHours());
};
