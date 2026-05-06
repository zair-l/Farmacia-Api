const validarDatosObligatorios = (camposObligatorios) => {
  return (req, res, next) => {
    const faltantes = camposObligatorios.filter(campo => !req.body[campo]);
    
    if (faltantes.length > 0) {
      return res.status(400).json({ 
        message: `Faltan datos obligatorios: ${faltantes.join(', ')}` 
      });
    }
    next();
  };
};

module.exports = { validarDatosObligatorios };