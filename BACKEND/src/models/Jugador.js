const mongoose = require('mongoose');

const jugadorSchema = new mongoose.Schema({
  nombre:       { type: String, required: true, trim: true },
  posicion:     { type: String, required: true },
  numero:       { type: Number },
  equipo:       { type: mongoose.Schema.Types.ObjectId, ref: 'Equipo', required: true },
  nacionalidad: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Jugador', jugadorSchema);
