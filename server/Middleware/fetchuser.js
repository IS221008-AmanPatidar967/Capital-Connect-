const jwt = require("jsonwebtoken");
require("dotenv").config();

module.exports = function fetchuser(req, res, next) {
  console.log("HEADERS:", req.headers);

  const token = req.headers["auth-token"];

  if (!token) {
    return res.status(401).json({
      success: false,
      error: "Please authenticate using a valid token",
    });
  }

  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.user = data;
    next();
  } catch (err) {
    console.log(err.message);
    return res.status(401).json({
      success: false,
      error: "Please authenticate using a valid token",
    });
  }
};