const express = require('express');
const router = express.Router();
const { createChantier} = require('../controllers/chantierController');

// CRUD
router.post("/register",createChantier);




module.exports = router;
