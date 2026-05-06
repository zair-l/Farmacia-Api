const { Medicamento, OrdenCompra, DetalleOrdenCompra } = require('../models');

const registrarCompra = async (req, res) => {
  try {
    const { CodLab, detalles } = req.body; 

    const nuevaOrden = await OrdenCompra.create({ CodLab, Total: 0 });
    let totalOrden = 0;

    for (const item of detalles) {
      const medicamento = await Medicamento.findByPk(item.codMedicamento);
      if (!medicamento) throw new Error(`Medicamento ${item.codMedicamento} no encontrado`);

      await DetalleOrdenCompra.create({
        NroOrdenC: nuevaOrden.NroOrdenC,
        CodMedicamento: medicamento.codMedicamento,
        cantidad: item.cantidad,
        precio: item.precio,
        montouni: item.cantidad * item.precio
      });

      medicamento.stock += item.cantidad;
      await medicamento.save();

      totalOrden += (item.cantidad * item.precio);
    }

    nuevaOrden.Total = totalOrden;
    await nuevaOrden.save();

    res.status(201).json({ message: 'Compra registrada y stock incrementado', orden: nuevaOrden });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { registrarCompra };