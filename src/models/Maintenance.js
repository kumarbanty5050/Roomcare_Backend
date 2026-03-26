module.exports = (sequelize, DataTypes) => {
  const Maintenance = sequelize.define("Maintenance", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    issue: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM("OPEN", "IN_PROGRESS", "RESOLVED"),
      defaultValue: "OPEN"
    },
    priority: {
      type: DataTypes.ENUM("LOW", "MEDIUM", "HIGH"),
      defaultValue: "MEDIUM"
    }
  });

  Maintenance.associate = models => {
    Maintenance.belongsTo(models.Property, { foreignKey: "property_id" });
    Maintenance.belongsTo(models.Room, { foreignKey: "room_id" });
    Maintenance.belongsTo(models.User, { foreignKey: "raised_by" });
  };

  return Maintenance;
};
