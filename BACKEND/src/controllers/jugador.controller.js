const Jugador = require('../models/Jugador');

const crear = async (req, res) => {
  try {
    const jugador = await Jugador.create(req.body);
    res.status(201).json(jugador);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const obtenerTodos = async (req, res) => {
  try {
    const jugadores = await Jugador.find().populate('equipo', 'nombre pais');
    res.json(jugadores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const obtenerPorId = async (req, res) => {
  try {
    const jugador = await Jugador.findById(req.params.id).populate('equipo', 'nombre pais');
    if (!jugador) return res.status(404).json({ error: 'Jugador no encontrado' });
    res.json(jugador);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const actualizar = async (req, res) => {
  try {
    const jugador = await Jugador.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!jugador) return res.status(404).json({ error: 'Jugador no encontrado' });
    res.json(jugador);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const eliminar = async (req, res) => {
  try {
    const jugador = await Jugador.findByIdAndDelete(req.params.id);
    if (!jugador) return res.status(404).json({ error: 'Jugador no encontrado' });
    res.json({ mensaje: 'Jugador eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { crear, obtenerTodos, obtenerPorId, actualizar, eliminar };
