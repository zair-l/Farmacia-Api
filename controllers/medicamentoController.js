const Medicamento = require('../models/Medicamento');

const obtenerMedicamentos = async (req, res) => {
  try {
    const medicamentos = await Medicamento.findAll();
    res.json(medicamentos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const crearMedicamento = async (req, res) => {
  try {
    const nuevoMedicamento = await Medicamento.create(req.body);
    res.status(201).json(nuevoMedicamento);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const actualizarMedicamento = async (req, res) => {
  try {
    const { id } = req.params;
    const [actualizado] = await Medicamento.update(req.body, { where: { codMedicamento: id } });
    if (!actualizado) return res.status(404).json({ message: 'Medicamento no encontrado' });
    res.json({ message: 'Medicamento actualizado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const eliminarMedicamento = async (req, res) => {
  try {
    const { id } = req.params;
    const eliminado = await Medicamento.destroy({ where: { codMedicamento: id } });
    if (!eliminado) return res.status(404).json({ message: 'Medicamento no encontrado' });
    res.json({ message: 'Medicamento eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { obtenerMedicamentos, crearMedicamento, actualizarMedicamento, eliminarMedicamento };