const express = require('express');
const router = express.Router();
const Client = require('../models/Clients');
const authMiddleware = require('../middleware/authMiddleware');

const{ createClient }= require('../controllers/clientController');
router.post('/register', createClient);


//  GET - Récupérer tous les clients
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { userId, role } = req.user;

    let clients;
    if (role === 'superadmin') {
      clients = await Client.find().sort({ createdAt: -1 });
    } else {
      clients = await Client.find({ user_id: userId }).sort({ createdAt: -1 });
    }

    res.json({
      success: true,
      clients
    });
  } catch (error) {
    console.error('❌ Erreur GET clients:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
});

module.exports = router;










// const express = require('express');
// const router = express.Router();
// const { createClient, getAllClients} = require('../controllers/clientController');

// // CRUD
// router.post("/register",createClient);
// router.get("/getAll",getAllClients)



// module.exports = router;
