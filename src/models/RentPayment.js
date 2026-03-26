module.exports = (sequelize, DataTypes) => {
  const RentPayment = sequelize.define("RentPayment", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    month: {
      type: DataTypes.STRING,
      allowNull: false
    },
    amount: DataTypes.DECIMAL,
    status: {
      type: DataTypes.ENUM("PAID", "PENDING"),
      defaultValue: "PAID"
    },
    paid_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    indexes: [
      {
        unique: true,
        fields: ["tenant_id", "month"]
      }
    ]
  });

  RentPayment.associate = models => {
    RentPayment.belongsTo(models.Tenant, { foreignKey: "tenant_id" });
  };

  return RentPayment;
};
