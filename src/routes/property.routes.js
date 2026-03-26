const router = require("express").Router();
const controller = require("../controllers/property.controller");
const { verifyToken, allowRoles } = require("../middlewares/auth.middleware");

// Create a new property (OWNER only)
router.post(
  "/",
  verifyToken,
  allowRoles("owner"),
  controller.createProperty
);

// Get all properties (OWNER / MANAGER)
router.get(
  "/",
  verifyToken,
  allowRoles("owner", "manager"),
  controller.getAllProperties
);

// Get single property by ID (OWNER / MANAGER)
router.get(
  "/:id",
  verifyToken,
  allowRoles("owner", "manager"),
  controller.getPropertyById
);

// Update property by ID (OWNER only)
router.put(
  "/:id",
  verifyToken,
  allowRoles("owner"),
  controller.updateProperty
);

// Delete property by ID (OWNER only, soft delete)
router.delete(
  "/:id",
  verifyToken,
  allowRoles("owner"),
  controller.deleteProperty
);

module.exports = router;
