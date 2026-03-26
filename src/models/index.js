const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const models = {};

models.User = require("./User")(sequelize, Sequelize.DataTypes);
models.Property = require("./Property")(sequelize, Sequelize.DataTypes);
models.Room = require("./Room")(sequelize, Sequelize.DataTypes);
models.Tenant = require("./Tenant")(sequelize, Sequelize.DataTypes);
models.RentPayment = require("./RentPayment")(sequelize, Sequelize.DataTypes);
models.Maintenance = require("./Maintenance")(sequelize, Sequelize.DataTypes);
models.OTP = require("./OTP")(sequelize, Sequelize.DataTypes);

Object.values(models).forEach(model => {
  if (model.associate) model.associate(models);
});

models.sequelize = sequelize;
models.Sequelize = Sequelize;

module.exports = models;
