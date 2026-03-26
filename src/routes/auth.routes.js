const router = require("express").Router();
const controller = require("../controllers/auth.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

router.post("/register", controller.register);
router.post("/login", controller.login);
router.post("/login-otp", controller.loginWithOtp);
router.post("/refresh", controller.refresh);
router.get("/me", verifyToken, controller.me);

module.exports = router;
