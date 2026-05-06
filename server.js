const express = require('express');
require('dotenv').config();

// Importar la conexión desde el index de modelos para garantizar las relaciones
const { sequelize } = require('./models');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const medicamentoRoutes = require('./routes/medicamentoRoutes');
const ventaRoutes = require('./routes/ventaRoutes');
const compraRoutes = require('./routes/compraRoutes');

const app = express();
app.use(express.json());

// Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/medicamentos', medicamentoRoutes);
app.use('/api/ventas', ventaRoutes);
app.use('/api/compras', compraRoutes);

const PORT = process.env.PORT || 3000;

// Sincronizar DB y levantar servidor
sequelize.sync({ force: false }).then(() => {
  console.log('Base de datos y relaciones sincronizadas correctamente.');
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Error al conectar la base de datos:', err);
});