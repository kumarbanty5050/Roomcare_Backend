const { Maintenance } = require("../models");

exports.createRequest = async (req, res) => {
  try {
    const { property_id, room_id, issue, priority } = req.body;

    const maintenance = await Maintenance.create({
      property_id,
      room_id,
      issue,
      priority,
      raised_by: req.user.id
    });

    res.status(201).json(maintenance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllRequests = async (req, res) => {
  try {
    const requests = await Maintenance.findAll({
      order: [["createdAt", "DESC"]]
    });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const maintenance = await Maintenance.findByPk(id);
    if (!maintenance) {
      return res.status(404).json({ message: "Request not found" });
    }

    await maintenance.update({ status });
    res.json({ message: "Status updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
