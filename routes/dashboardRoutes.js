const express = require('express');
const router = express.Router();
const Client = require('../models/Clients');
const Chantier = require('../models/Chantiers');
const Materiel = require('../models/Materiels');
const Devis = require('../models/Devis'); // À créer
const authMiddleware = require('../middleware/authMiddleware'); // Ton middleware JWT

// ✅ Route : Stats globales pour SuperAdmin (DOIT ÊTRE AVANT /:userId)
router.get('/stats/all', authMiddleware, async (req, res) => {
  try {
    // Vérifier que c'est bien un SuperAdmin
    if (req.user.role !== 'superadmin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Accès refusé' 
      });

// ✅ Route : Liste des devis pour un Admin
router.get('/devis/:userId', authMiddleware, async (req, res) => {
  try {
    const { userId } = req.params;

    const devis = await Devis.find({ user_id: userId })
      .populate('client_id', 'nom_prenom')
      .populate('chantier_id', 'total_metrage')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      devis: devis.map(d => ({
        id: d._id,
        numero: d.numero,
        clientId: d.client_id?._id,
        clientNom: d.client_id?.nom_prenom,
        totalMetrage: d.chantier_id?.total_metrage,
        date: d.date,
        statut: d.statut
      }))
    });
  } catch (error) {
    console.error('❌ Erreur devis user:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
});
    }

    // Compter toutes les données
    const clientsCount = await Client.countDocuments();
    const chantiersCount = await Chantier.countDocuments();
    const materielsCount = await Materiel.countDocuments();
    const devisCount = await Devis.countDocuments();

    res.json({
      success: true,
      stats: {
        clients: clientsCount,
        chantiers: chantiersCount,
        materiels: materielsCount,
        devis: devisCount
      }
    });
  } catch (error) {
    console.error('❌ Erreur stats all:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
});

// ✅ Route : Stats pour un Admin spécifique (APRÈS /all)
router.get('/stats/:userId', authMiddleware, async (req, res) => {
  try {
    const { userId } = req.params;

    // Compter les données de cet admin
    const clientsCount = await Client.countDocuments({ user_id: userId });
    const chantiersCount = await Chantier.countDocuments({ user_id: userId });
    const materielsCount = await Materiel.countDocuments({ user_id: userId });
    const devisCount = await Devis.countDocuments({ user_id: userId });

    res.json({
      success: true,
      stats: {
        clients: clientsCount,
        chantiers: chantiersCount,
        materiels: materielsCount,
        devis: devisCount
      }
    });
  } catch (error) {
    console.error('❌ Erreur stats user:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
});

// ✅ Route : Liste de tous les devis pour SuperAdmin (AVANT /:userId)
router.get('/devis/all', authMiddleware, async (req, res) => {
  try {
    // Vérifier que c'est bien un SuperAdmin
    if (req.user.role !== 'superadmin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Accès refusé' 
      });
    }

    const devis = await Devis.find()
      .populate('client_id', 'nom_prenom')
      .populate('chantier_id', 'total_metrage')
      .populate('user_id', 'nom_prenom')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      devis: devis.map(d => ({
        id: d._id,
        numero: d.numero,
        clientId: d.client_id?._id,
        clientNom: d.client_id?.nom_prenom,
        totalMetrage: d.chantier_id?.total_metrage,
        date: d.date,
        statut: d.statut,
        userId: d.user_id?._id,
        userNom: d.user_id?.nom_prenom
      }))
    });
  } catch (error) {
    console.error('❌ Erreur devis all:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
});

module.exports = router;