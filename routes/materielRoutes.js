const express = require('express');
const router = express.Router();
const{ createMateriel,getAllMateriels }= require('../controllers/materielController');

router.post('/register', createMateriel);
router.get('/getAll', getAllMateriels);
// router.put('/:id', materielController.updateMateriel);
// router.delete('/:id', materielController.deleteMateriel);

module.exports = router;
