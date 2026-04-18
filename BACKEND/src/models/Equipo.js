const mongoose = require('mongoose');

const equipoSchema = new mongoose.Schema({
  nombre:      { type: String, required: true, trim: true },
  pais:        { type: String, required: true },
  estadio:     { type: String },
  fundacion:   { type: Number },
  descripcion: { type: String },
  escudoUrl:   { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Equipo', equipoSchema);
