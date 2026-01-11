const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  nom_prenom: {
    type: String,
    required: [true, 'Le nom complet est requis'],
    trim: true
  },
  adresse_user: {
    type: String,
    required: [true, 'L\'adresse est requise']
  },
  tel_user: {
    type: String,
    required: [true, 'Le téléphone est requis'],
    match: [/^\+?\d{9,15}$/, 'Numéro de téléphone invalide']
  },
  email: {
    type: String,
    required: [true, 'L\'email est requis'],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Email invalide']
  },
  password: {
    type: String,
    required: [true, 'Le mot de passe est requis'],
    minlength: 6,
    select: false
  },
  role: {
    type: String,
    enum: ['superadmin', 'admin'],
    default: 'admin'
  },
}, {
  timestamps: true
});

// 🔐 Hasher le mot de passe avant save
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return; // si pas modifié, on ne fait rien
  this.password = await bcrypt.hash(this.password, 10);
});

// ✅ Méthode pour comparer le mot de passe lors du login
userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
