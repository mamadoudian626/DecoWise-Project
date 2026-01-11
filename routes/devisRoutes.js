const express = require('express');
const router = express.Router();
const Devis = require('../models/Devis');
const Chantier = require('../models/Chantiers');
const Client = require('../models/Clients');
const authMiddleware = require('../middleware/authMiddleware');

// Fonction pour générer le numéro de devis automatique
async function generateDevisNumber() {
  const lastDevis = await Devis.findOne().sort({ createdAt: -1 });
  
  if (!lastDevis || !lastDevis.numero) {
    return 'dev-001';
  }
  
  // Extraire le numéro (dev-001 → 001)
  const lastNumber = parseInt(lastDevis.numero.split('-')[1]);
  const newNumber = (lastNumber + 1).toString().padStart(3, '0');
  
  return `dev-${newNumber}`;
}

// ✅ POST - Créer un devis
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      client_id,
      client_nom,
      client_adresse,
      client_tel,
      chantier,
      materiels,
      prix_m2,
      total_materiels,
      transport,
      main_oeuvre,
      grand_total,
      user_id
    } = req.body;

    // 1. Créer ou récupérer le client
    let clientData;
    if (client_id) {
      clientData = await Client.findById(client_id);
    } else {
      // Créer un nouveau client si non existant
      const existingClient = await Client.findOne({ telephone: client_tel });
      
      if (existingClient) {
        clientData = existingClient;
      } else {
        clientData = new Client({
          nom_prenom: client_nom,
          telephone: client_tel,
          adresse_clt: client_adresse,
          user_id
        });
        await clientData.save();
      }
    }

    // 2. Créer le chantier
    const newChantier = new Chantier({
      adresse_chantier: chantier.adresse,
      total_metrage: chantier.total_metrage,
      type_deco: chantier.type_deco || 'plafond',
      user_id
    });
    await newChantier.save();

    // 3. Générer le numéro de devis
    const numero = await generateDevisNumber();

    // 4. Créer le devis avec SNAPSHOT des matériels
    const newDevis = new Devis({
      numero,
      client_id: clientData._id,
      chantier_id: newChantier._id,
      user_id,
      
      // SNAPSHOT : On sauvegarde les prix actuels
      materiels: materiels.map(m => ({
        materiel_id: m.materiel_id,
        designation: m.designation,
        quantite: m.quantite,
        prix_unitaire: m.prix_unitaire,
        montant_total: m.montant_total
      })),
      
      prix_m2,
      total_materiels,
      transport,
      main_oeuvre,
      grand_total,
      
      statut: 'En attente', // Statut par défaut
      date: new Date()
    });

    await newDevis.save();

    console.log('✅ Devis créé:', numero);

    res.status(201).json({
      success: true,
      message: 'Devis créé avec succès',
      devis: newDevis
    });
  } catch (error) {
    console.error('❌ Erreur création devis:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du devis',
      error: error.message
    });
  }
});

// ✅ GET - Récupérer un devis par ID (pour le reçu)
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const devis = await Devis.findById(req.params.id)
      .populate('client_id')
      .populate('chantier_id')
      .populate('user_id', 'nom_prenom');

    if (!devis) {
      return res.status(404).json({
        success: false,
        message: 'Devis non trouvé'
      });
    }

    res.json({
      success: true,
      devis
    });
  } catch (error) {
    console.error('❌ Erreur GET devis:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
});

// ✅ PATCH - Changer le statut d'un devis
router.patch('/:id/statut', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { statut } = req.body;
    const { userId, role } = req.user;

    // Vérifier que le statut est valide
    if (!['En attente', 'Accepté', 'Annuler'].includes(statut)) {
      return res.status(400).json({
        success: false,
        message: 'Statut invalide'
      });
    }

    // Trouver le devis
    const devis = await Devis.findById(id);

    if (!devis) {
      return res.status(404).json({
        success: false,
        message: 'Devis non trouvé'
      });
    }

    // Vérifier les permissions (sauf superadmin)
    if (role !== 'superadmin' && devis.user_id.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'avez pas le droit de modifier ce devis'
      });
    }

    // Mettre à jour le statut
    devis.statut = statut;
    await devis.save();

    res.json({
      success: true,
      message: `Statut changé en "${statut}"`,
      devis
    });
  } catch (error) {
    console.error('❌ Erreur PATCH statut:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
});

module.exports = router;