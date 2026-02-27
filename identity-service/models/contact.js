const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Contact = sequelize.define("Contact", {
  phoneNumber: DataTypes.STRING,
  email: DataTypes.STRING,
  linkedId: DataTypes.INTEGER,
  linkPrecedence: DataTypes.STRING,
}, {
  timestamps: true,
  paranoid: true,
});

module.exports = Contact;