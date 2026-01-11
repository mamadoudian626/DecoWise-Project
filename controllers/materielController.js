const Materiel = require('../models/Materiels');

// ➕ Créer un matériel
exports.createMateriel = async (req, res) => {
    try {
      const { designation, prix_unitaire, user_id } = req.body;
  
      // Vérifie si un matériel avec la même désignation (insensible à la casse) existe déjà
      const existing = await Materiel.findOne({
        designation: { $regex: `^${designation}$`, $options: 'i' }
      });
  
      if (existing) {
        return res.status(400).json({ error: '⚠️ Cette désignation existe déjà.' });
      }
  
      const nouveauMateriel = new Materiel({ designation, prix_unitaire,user_id });
      const materielEnregistre = await nouveauMateriel.save();
  
      res.status(201).json(materielEnregistre);
  
    } catch (err) {
      res.status(500).json({ error: 'Erreur lors de la création.' });
    }
  };

  // 📥 Lister tous les matériels
exports.getAllMateriels = async (req, res) => {
    try {
      const materiels = await Materiel.find();
      res.status(200).json(materiels);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  