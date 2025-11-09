const express = require('express');
const router = express.Router();
const {
    addAvis,
    getAllAvis,
    getAvisById,
    getAvisByArticle,
    updateAvis,
    deleteAvis
} = require('../controllers/avisController');

// Routes pour les avis
router.post('/', addAvis);
router.get('/', getAllAvis);
router.get('/:id', getAvisById);
router.get('/article/:articleId', getAvisByArticle);
router.put('/:id', updateAvis);
router.delete('/:id', deleteAvis);

module.exports = router;

