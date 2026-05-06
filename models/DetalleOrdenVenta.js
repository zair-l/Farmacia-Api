// --- DetalleOrdenVenta.js ---
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DetalleOrdenVenta = sequelize.define('DetalleOrdenVenta', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  descripcionMed: { type: DataTypes.STRING },
  cantidadRequerida: { type: DataTypes.INTEGER, allowNull: false }
}, { timestamps: false });
module.exports = DetalleOrdenVenta;