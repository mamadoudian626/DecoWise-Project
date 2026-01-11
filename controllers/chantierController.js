const Chantier = require('../models/Chantiers');


//Créer un chantier
exports.createChantier = async (req, res) => {
    try {
      const { adresse_chantier, total_metrage, type_deco,user_id } = req.body;
  
      // Création du chantier
      const chantier = new Chantier({
        adresse_chantier,
        total_metrage,
        type_deco,
        user_id
      });
      await chantier.save();

      res.status(201).json(chantier);
  
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };