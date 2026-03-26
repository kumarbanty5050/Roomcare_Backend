const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User, OTP } = require("../models");

/* =============================
   TOKEN GENERATOR
============================= */
const generateTokens = (user) => {
  const accessToken = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    { id: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  return { accessToken, refreshToken };
};

/* =============================
   REGISTER
============================= */
exports.register = async (req, res) => {
  try {
    const { mobile, role, name, email, password } = req.body;

    if (!mobile || !name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      mobile,
      email,
      password: hash,
      role: role || "tenant",
    });

    const { password: _, ...safeUser } = user.toJSON();

    res.status(201).json({
      message: "User registered successfully",
      user: safeUser,
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* =============================
   LOGIN WITH PASSWORD
============================= */
exports.login = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    if (!mobile || !password) {
      return res.status(400).json({ message: "Mobile and password required" });
    }

    const user = await User.findOne({ where: { mobile } });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const tokens = generateTokens(user);

    res.status(200).json({
      message: "Login successful",
      ...tokens,
      user: {
        id: user.id,
        name: user.name,
        mobile: user.mobile,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* =============================
   LOGIN WITH OTP
============================= */
exports.loginWithOtp = async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    if (!mobile || !otp) {
      return res.status(400).json({ message: "Mobile & OTP required" });
    }

    const user = await User.findOne({ where: { mobile } });
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const record = await OTP.findOne({
      where: { mobile, otp, is_verified: false },
    });

    if (!record) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (record.expires_at < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    // mark OTP as used
    record.is_verified = true;
    await record.save();

    // invalidate other OTPs for safety
    await OTP.update(
      { is_verified: true },
      { where: { mobile } }
    );

    const tokens = generateTokens(user);

    res.status(200).json({
      message: "OTP login successful",
      ...tokens,
      user: {
        id: user.id,
        name: user.name,
        mobile: user.mobile,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("OTP LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* =============================
   AUTH ME
============================= */
exports.me = async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const user = await User.findByPk(req.user.id, {
    attributes: ["id", "name", "email", "mobile", "role"],
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({ user });
};



/* =============================
   REFRESH TOKEN
============================= */
exports.refresh = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ message: "Missing token" });

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    const user = await User.findByPk(decoded.id, {
      attributes: ["id", "name", "email", "mobile", "role"],
    });
    if (!user) return res.status(401).json({ message: "User not found" });

    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    res.json({
      accessToken,
      refreshToken, // keep same refresh token
      user,         // ✅ send user back
    });
  } catch {
    res.status(403).json({ message: "Invalid refresh token" });
  }
};
