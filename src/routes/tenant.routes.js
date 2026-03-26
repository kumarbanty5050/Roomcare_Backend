const router = require("express").Router();
const controller = require("../controllers/tenant.controller");
const { verifyToken, allowRoles } = require("../middlewares/auth.middleware");

router.post("/allocate", verifyToken, allowRoles("OWNER", "MANAGER"), controller.allocate);

module.exports = router;
