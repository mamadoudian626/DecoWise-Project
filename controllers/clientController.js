
const Client = require('../models/Clients');


// Créer un nouveau client
exports.createClient = async (req, res) => {
  try {
    const { nom_prenom, telephone,  adresse_clt , user_id} = req.body;

    const verifiTel = await Client.findOne({ telephone });
    if (verifiTel) return res.status(400).json({ message: '⚠️ numero de telephone déjà utilisé.' });

    const nouveauClient = new Client({
      nom_prenom,
      telephone,
      adresse_clt,
      user_id
    });

    await nouveauClient.save();

    res.status(201).json({
      message: '✅ Client créé avec succès',
      client: nouveauClient,
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', erreur: error.message });
  }
};


// Récupérer tous les clients
exports.getAllClients = async (req, res) => {
  try {
    const clients = await Client.find();
    res.status(200).json(clients);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération des clients", error });
  }
};

// Récupérer un client par son ID
exports.getClientById = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: "Client non trouvé" });
    }
    res.status(200).json(client);
  } catch (error) {
    res.status(500).json({ message: " Erreur lors de la récupération", error });
  }
};

// Mettre à jour un client par ID (PUT)
exports.updateClient = async (req, res) => {
    try {
      const updatedClient = await Client.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!updatedClient) return res.status(404).json({ message: " ⚠️ Client non trouvé" });
      res.status(200).json('✅ client modifié avec succès');
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };
  
  // Supprimer un client 
  exports.deleteClient = async (req, res) => {
    try {
      const clientId = req.params.id;
  
      // Vérifie si ce client a déjà des chantiers
      const chantierExiste = await Chantier.findOne({ id_client: clientId });
      if (chantierExiste) {
        return res.status(400).json({
          message: "Impossible de supprimer ce client car il a déjà de chantiers."
        });
      }
  
      // Si pas de chantier, on peut supprimer le client
      const client = await Client.findByIdAndDelete(clientId);
      if (!client) return res.status(404).json({ message: "Client introuvable" });
  
      res.status(200).json({ message: "Client supprimé avec succès" });
  
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  