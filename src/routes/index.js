const router = require("express").Router();

router.use("/auth", require("./auth.routes"));
router.use("/otp", require("./otp.routes"));
router.use("/properties", require("./property.routes"));
router.use("/rooms", require("./room.routes"));
router.use("/tenants", require("./tenant.routes"));
router.use("/rent", require("./rent.routes"));
router.use("/maintenance", require("./maintenance.routes"));
router.use("/properties", require("./property.routes"));

module.exports = router;
