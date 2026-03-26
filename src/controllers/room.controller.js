const { Room } = require("../models");

exports.create = async (req, res) => {
  const room = await Room.create(req.body);
  res.status(201).json(room);
};
