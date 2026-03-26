const { sequelize, Tenant, Room } = require("../models");

exports.allocate = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { user_id, room_id } = req.body;

    const room = await Room.findByPk(room_id, { transaction });

    const count = await Tenant.count({
      where: { room_id, is_active: true },
      transaction
    });

    if (count >= room.capacity) {
      await transaction.rollback();
      return res.status(400).json({ message: "Room full" });
    }

    await Tenant.create({
      user_id,
      room_id
    }, { transaction });

    if (count + 1 === room.capacity) {
      await room.update({ status: "FULL" }, { transaction });
    }

    await transaction.commit();
    res.json({ message: "Tenant allocated" });

  } catch (err) {
    await transaction.rollback();
    res.status(500).json({ error: err.message });
  }
};
