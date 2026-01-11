const express = require('express');
const router = express.Router();
const { createUser, login} = require('../controllers/authController');

//chemin pour la creation d'un user
router.post("/register",createUser);
router.post("/login",login);



module.exports = router;
