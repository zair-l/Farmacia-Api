const sequelize = require('../config/database');

// Importar todos los modelos
const User = require('./User');
const Medicamento = require('./Medicamento');
const Especialidad = require('./Especialidad');
const TipoMedic = require('./TipoMedic');
const Laboratorio = require('./Laboratorio');
const OrdenCompra = require('./OrdenCompra');
const DetalleOrdenCompra = require('./DetalleOrdenCompra');
const OrdenVenta = require('./OrdenVenta');
const DetalleOrdenVenta = require('./DetalleOrdenVenta');


// Medicamento -> Especialidad y TipoMedic
Especialidad.hasMany(Medicamento, { foreignKey: 'CodEspec' });
Medicamento.belongsTo(Especialidad, { foreignKey: 'CodEspec' });

TipoMedic.hasMany(Medicamento, { foreignKey: 'CodTipoMed' });
Medicamento.belongsTo(TipoMedic, { foreignKey: 'CodTipoMed' });

// Compras -> Laboratorio, OrdenCompra, Detalle, Medicamento
Laboratorio.hasMany(OrdenCompra, { foreignKey: 'CodLab' });
OrdenCompra.belongsTo(Laboratorio, { foreignKey: 'CodLab' });

OrdenCompra.hasMany(DetalleOrdenCompra, { foreignKey: 'NroOrdenC' });
DetalleOrdenCompra.belongsTo(OrdenCompra, { foreignKey: 'NroOrdenC' });

Medicamento.hasMany(DetalleOrdenCompra, { foreignKey: 'CodMedicamento' });
DetalleOrdenCompra.belongsTo(Medicamento, { foreignKey: 'CodMedicamento' });

// Ventas -> OrdenVenta, Detalle, Medicamento
OrdenVenta.hasMany(DetalleOrdenVenta, { foreignKey: 'NroOrdenVta' });
DetalleOrdenVenta.belongsTo(OrdenVenta, { foreignKey: 'NroOrdenVta' });

Medicamento.hasMany(DetalleOrdenVenta, { foreignKey: 'CodMedicamento' });
DetalleOrdenVenta.belongsTo(Medicamento, { foreignKey: 'CodMedicamento' });

module.exports = {
  sequelize, User, Medicamento, Especialidad, TipoMedic, 
  Laboratorio, OrdenCompra, DetalleOrdenCompra, OrdenVenta, DetalleOrdenVenta
};