
const mongoose = require('mongoose');

const materielSchema = new mongoose.Schema({
  designation: {
    type: String,
    required: [true, 'Le nom du materiel est obligatoire'],
    unique: true,
    trim: true
  },
  prix_unitaire: {
    type: Number,
    required: true,
    min: [1,'Le prix doit etre positif']
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Users',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Materiels', materielSchema);
