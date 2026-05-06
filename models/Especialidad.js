const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Especialidad = sequelize.define('Especialidad', {
  CodEspec: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  descripcionEsp: { type: DataTypes.STRING, allowNull: false }
}, { timestamps: false });

module.exports = Especialidad;