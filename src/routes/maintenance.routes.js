const router = require("express").Router();
const controller = require("../controllers/maintenance.controller");
const { verifyToken, allowRoles } = require("../middlewares/auth.middleware");

// Tenant / Owner / Manager can raise request
router.post(
  "/",
  verifyToken,
  allowRoles("TENANT", "OWNER", "MANAGER"),
  controller.createRequest
);

// Owner / Manager can view all
router.get(
  "/",
  verifyToken,
  allowRoles("OWNER", "MANAGER"),
  controller.getAllRequests
);

// Owner / Manager can update status
router.patch(
  "/:id/status",
  verifyToken,
  allowRoles("OWNER", "MANAGER"),
  controller.updateStatus
);

module.exports = router;
