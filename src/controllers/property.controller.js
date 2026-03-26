const { Property } = require("../models");

// Create a new property
exports.createProperty = async (req, res) => {
  try {
    const { name, address } = req.body;
    const owner_id = req.user.id;

    const property = await Property.create({ name, address, owner_id });

    res.status(201).json(property);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all properties (OWNER / MANAGER)
exports.getAllProperties = async (req, res) => {
  try {
    const properties = await Property.findAll();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single property by ID
exports.getPropertyById = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });
    res.json(property);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update property
exports.updateProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    await property.update(req.body);
    res.json({ message: "Property updated", property });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete property (soft delete recommended)
exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    // Soft delete example: add a flag or just destroy
    // await property.destroy(); // hard delete
    await property.update({ deletedAt: new Date() }); // soft delete example
    res.json({ message: "Property deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
