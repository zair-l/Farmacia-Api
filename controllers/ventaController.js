const Medicamento = require('../models/Medicamento');

const registrarVenta = async (req, res) => {
  try {
    const { codMedicamento, cantidadRequerida } = req.body;

    const medicamento = await Medicamento.findByPk(codMedicamento);
    if (!medicamento) return res.status(404).json({ message: 'Medicamento no encontrado' });

    if (medicamento.stock < cantidadRequerida) {
      return res.status(400).json({ message: `Stock insuficiente. Stock actual: ${medicamento.stock}` });
    }

    medicamento.stock -= cantidadRequerida;
    await medicamento.save();

    
    res.status(201).json({ message: 'Venta registrada y stock actualizado', stockRestante: medicamento.stock });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { registrarVenta };