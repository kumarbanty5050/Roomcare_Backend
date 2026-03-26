module.exports = (sequelize, DataTypes) => {
  const Tenant = sequelize.define("Tenant", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    joining_date: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    leaving_date: DataTypes.DATE,
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  });

  Tenant.associate = models => {
    Tenant.belongsTo(models.User, { foreignKey: "user_id" });
    Tenant.belongsTo(models.Room, { foreignKey: "room_id" });
    Tenant.hasMany(models.RentPayment);
  };

  return Tenant;
};
