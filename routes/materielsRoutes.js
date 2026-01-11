const express = require('express');
const router = express.Router();
const Materiel = require('../models/Materiels');
const authMiddleware = require('../middleware/authMiddleware');

// ✅ GET - Récupérer tous les matériels de l'utilisateur
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { userId, role } = req.user;

    let materiels;
    if (role === 'superadmin') {
      // SuperAdmin voit tous les matériels
      materiels = await Materiel.find().sort({ createdAt: -1 });
    } else {
      // Admin voit seulement ses matériels
      materiels = await Materiel.find({ user_id: userId }).sort({ createdAt: -1 });
    }

    res.json({
      success: true,
      materiels
    });
  } catch (error) {
    console.error('❌ Erreur GET matériels:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
});

// ✅ POST - Ajouter un matériel
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { designation, prix_unitaire, user_id } = req.body;

    // Vérifier si la désignation existe déjà pour cet utilisateur
    const existingMateriel = await Materiel.findOne({ 
      designation: designation.trim(),
      user_id 
    });

    if (existingMateriel) {
      return res.status(400).json({
        success: false,
        message: 'Un matériel avec cette désignation existe déjà'
      });
    }

    // Créer le matériel
    const materiel = new Materiel({
      designation: designation.trim(),
      prix_unitaire,
      user_id
    });

    await materiel.save();

    res.status(201).json({
      success: true,
      message: 'Matériel ajouté avec succès',
      materiel
    });
  } catch (error) {
    console.error('❌ Erreur POST matériel:', error);
    
    // Gestion de l'erreur de duplication (si unique au niveau du schéma)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Cette désignation existe déjà'
      });
    }

    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
});

// ✅ PUT - Modifier un matériel
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { designation, prix_unitaire } = req.body;
    const { userId, role } = req.user;

    // Trouver le matériel
    const materiel = await Materiel.findById(id);

    if (!materiel) {
      return res.status(404).json({
        success: false,
        message: 'Matériel non trouvé'
      });
    }

    // Vérifier que l'utilisateur a le droit de modifier (sauf superadmin)
    if (role !== 'superadmin' && materiel.user_id.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'avez pas le droit de modifier ce matériel'
      });
    }

    // Vérifier si la nouvelle désignation existe déjà (sauf pour ce matériel)
    if (designation && designation.trim() !== materiel.designation) {
      const existingMateriel = await Materiel.findOne({
        designation: designation.trim(),
        user_id: materiel.user_id,
        _id: { $ne: id }
      });

      if (existingMateriel) {
        return res.status(400).json({
          success: false,
          message: 'Un matériel avec cette désignation existe déjà'
        });
      }
    }

    // Mettre à jour
    materiel.designation = designation ? designation.trim() : materiel.designation;
    materiel.prix_unitaire = prix_unitaire || materiel.prix_unitaire;

    await materiel.save();

    res.json({
      success: true,
      message: 'Matériel modifié avec succès',
      materiel
    });
  } catch (error) {
    console.error('❌ Erreur PUT matériel:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
});

// ✅ DELETE - Supprimer un matériel
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, role } = req.user;

    // Trouver le matériel
    const materiel = await Materiel.findById(id);

    if (!materiel) {
      return res.status(404).json({
        success: false,
        message: 'Matériel non trouvé'
      });
    }

    // Vérifier que l'utilisateur a le droit de supprimer (sauf superadmin)
    if (role !== 'superadmin' && materiel.user_id.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'avez pas le droit de supprimer ce matériel'
      });
    }

    await Materiel.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Matériel supprimé avec succès'
    });
  } catch (error) {
    console.error('❌ Erreur DELETE matériel:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
});

module.exports = router;