// --- OrdenVenta.js ---
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OrdenVenta = sequelize.define('OrdenVenta', {
  NroOrdenVta: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  fechaEmision: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  Motivo: { type: DataTypes.STRING },
  Situacion: { type: DataTypes.STRING, defaultValue: 'COMPLETADA' }
});
module.exports = OrdenVenta;