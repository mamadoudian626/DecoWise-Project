const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    nom_prenom: {
        type: String,
        required: [true, 'Le nom complet est requis'],
        trim: true
      },
telephone: {
    type: String,
    required: true,
    unique: true,
    match: [/^\+?\d{9,15}$/, 'Numéro de téléphone invalide']
// Tu définis une expression régulière (regex) pour valider le format du numéro :
//\+? peut commencer par +
// ^\d{9,15}$ signifie :

// ^ début de la chaîne

// \d{9,15} : seulement des chiffres (\d = digit) entre 9 et 15 chiffres

// $ fin de la chaîne
  },
  adresse_clt: {
    type: String,
    required: [true, 'L\'adresse est requise']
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
});

module.exports = mongoose.model('Clients', clientSchema);
