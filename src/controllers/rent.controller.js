const { RentPayment } = require("../models");

exports.pay = async (req, res) => {
  try {
    const rent = await RentPayment.create(req.body);
    res.status(201).json(rent);
  } catch (err) {
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ message: "Rent already paid" });
    }
    res.status(500).json({ error: err.message });
  }
};
