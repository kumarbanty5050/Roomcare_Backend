module.exports = (sequelize, DataTypes) => {
  const Property = sequelize.define("Property", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: DataTypes.STRING,
    address: DataTypes.TEXT
  });

  Property.associate = models => {
    Property.belongsTo(models.User, { foreignKey: "owner_id" });
    Property.hasMany(models.Room);
  };

  return Property;
};
