const mongoose = require('mongoose');

const chantierSchema = new mongoose.Schema({
  adresse_chantier: {
    type: String,
    required: true,
    trim: true
  },
  total_metrage: {
    type: Number,
    required: [true, 'Le total metrage est requis']
  },
  type_deco: {
    type: String,
    enum: ['plafond', 'corniche'],
    default: 'plafond',
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Users',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

  module.exports = mongoose.model('Chantiers',chantierSchema)