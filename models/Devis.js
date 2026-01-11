const mongoose = require('mongoose');

const devisSchema = new mongoose.Schema({
  numero: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  client_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Clients',  // Vérifie que c'est bien 'Clients'
    required: true
  },
  chantier_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chantiers',  // Vérifie que c'est bien 'Chantiers'
    required: true
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',  // ⚠️ Change en 'User' si ton modèle s'appelle 'User'
    required: true
  },
  
  // SNAPSHOT des matériels
  materiels: [{
    materiel_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Materiels'
    },
    designation: String,
    quantite: Number,
    prix_unitaire: Number,
    montant_total: Number
  }],
  
  prix_m2: {
    type: Number,
    required: true
  },
  total_materiels: {
    type: Number,
    required: true
  },
  transport: {
    type: Number,
    default: 0
  },
  main_oeuvre: {
    type: Number,
    required: true
  },
  grand_total: {
    type: Number,
    required: true
  },
  
  statut: {
    type: String,
    enum: ['En attente', 'Accepté', 'Annuler'],
    default: 'En attente'
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Devis', devisSchema);