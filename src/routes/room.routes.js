const router = require("express").Router();
const controller = require("../controllers/room.controller");
const { verifyToken, allowRoles } = require("../middlewares/auth.middleware");

router.post("/", verifyToken, allowRoles("OWNER", "MANAGER"), controller.create);

module.exports = router;
