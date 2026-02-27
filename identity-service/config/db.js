const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("identitydb", "postgres", "Roopa123", {
  host: "localhost",
  dialect: "postgres",
});

module.exports = sequelize;