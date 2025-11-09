const express = require('express');
const router = express.Router();
const {
    addArticle,
    getAllArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    getAvisByArticle,
    getArticlesByPrice,
    getArticlesByRating
} = require('../controllers/articleController');

// Routes pour les articles
router.post('/', addArticle);
router.get('/sort/price', getArticlesByPrice);
router.get('/sort/rating', getArticlesByRating);
router.get('/', getAllArticles);
router.get('/:id/avis', getAvisByArticle);
router.get('/:id', getArticleById);
router.put('/:id', updateArticle);
router.delete('/:id', deleteArticle);

module.exports = router;

