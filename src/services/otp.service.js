const crypto = require("crypto");

exports.generateOTP = () => {
  // return crypto.randomInt(100000, 999999).toString();
    return 752078;
};

exports.getExpiryTime = () => {
  return new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
};
