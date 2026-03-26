module.exports = (sequelize, DataTypes) => {
  const Room = sequelize.define("Room", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    room_number: DataTypes.STRING,
    capacity: DataTypes.INTEGER,
    rent: DataTypes.DECIMAL,
    status: {
      type: DataTypes.ENUM("AVAILABLE", "FULL"),
      defaultValue: "AVAILABLE"
    }
  });

  Room.associate = models => {
    Room.belongsTo(models.Property);
    Room.hasMany(models.Tenant);
  };

  return Room;
};
