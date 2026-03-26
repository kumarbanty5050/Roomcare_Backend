const router = require("express").Router();
const controller = require("../controllers/rent.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

router.post("/pay", verifyToken, controller.pay);

module.exports = router;
