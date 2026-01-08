// middlewares/validateProfile.js

function isValidDate(d) {
  return d instanceof Date && !isNaN(d);
}

exports.validateProfile = (req, res, next) => {
  const { name, dob } = req.body;

  // name validation
  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: "Valid name is required"
    });
  }

  // dob validation
  if (!dob) {
    return res.status(400).json({
      success: false,
      message: "DOB is required in YYYY-MM-DD format"
    });
  }

  const date = new Date(dob);

  if (!isValidDate(date)) {
    return res.status(400).json({
      success: false,
      message: "Invalid DOB format. Use YYYY-MM-DD"
    });
  }

  // future date check
  const today = new Date();
  if (date > today) {
    return res.status(400).json({
      success: false,
      message: "DOB cannot be a future date"
    });
  }

  next();
};
