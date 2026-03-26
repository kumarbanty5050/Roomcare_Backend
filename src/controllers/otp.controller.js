const models = require("../models");
const OTP = models.OTP;

const { generateOTP, getExpiryTime } = require("../services/otp.service");

// SEND OTP
exports.sendOTP = async (req, res) => {
  try {
    const { mobile } = req.body;

    if (!mobile) {
      return res.status(400).json({ message: "Mobile number required" });
    }

    const otp = generateOTP();

    // delete old OTPs
    await OTP.destroy({ where: { mobile } });

    await OTP.create({
      mobile,
      otp,
      expires_at: getExpiryTime()
    });

    // SMS gateway integration goes here
    console.log(`📩 OTP for ${mobile}: ${otp}`);

    res.status(200).json({ message: "OTP sent successfully" });
  } catch (error) {
    console.error("SEND OTP ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

// VERIFY OTP
exports.verifyOTP = async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    const record = await OTP.findOne({
      where: { mobile, otp, is_verified: false }
    });

    if (!record) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (record.expires_at < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    record.is_verified = true;
    await record.save();

    res.status(200).json({ message: "Mobile verified successfully" });
  } catch (error) {
    console.error("VERIFY OTP ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
