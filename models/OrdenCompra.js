const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OrdenCompra = sequelize.define('OrdenCompra', {
  NroOrdenC: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  fechaEmision: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  Situacion: { type: DataTypes.STRING, defaultValue: 'PENDIENTE' },
  Total: { type: DataTypes.DECIMAL(10, 2) },
  NrofacturaProv: { type: DataTypes.STRING }
});
module.exports = OrdenCompra;