const Article = require('../models/Article');
const Avis = require('../models/Avis');

// Ajouter un article
const addArticle = async (req, res) => {
    try {
        const article = new Article(req.body);
        await article.save();
        await article.populate('user', 'prenom avatar email');
        res.status(201).json(article);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Lire tous les articles
const getAllArticles = async (req, res) => {
    try {
        const articles = await Article.find()
            .populate('user', 'prenom avatar email')
            .populate('avis');
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Lire un article par son ID
const getArticleById = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id)
            .populate('user', 'prenom avatar email')
            .populate({
                path: 'avis',
                populate: {
                    path: 'user',
                    select: 'prenom avatar email'
                }
            });

        if (!article) {
            return res.status(404).json({ error: 'Article non trouvé' });
        }
        res.status(200).json(article);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Modifier un article
const updateArticle = async (req, res) => {
    try {
        const article = await Article.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )
            .populate('user', 'prenom avatar email')
            .populate('avis');

        if (!article) {
            return res.status(404).json({ error: 'Article non trouvé' });
        }
        res.status(200).json(article);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Supprimer un article
const deleteArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) {
            return res.status(404).json({ error: 'Article non trouvé' });
        }

        // Supprimer tous les avis associés
        await Avis.deleteMany({ article: req.params.id });

        await Article.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Article supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Récupérer les avis d'un article
const getAvisByArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) {
            return res.status(404).json({ error: 'Article non trouvé' });
        }

        const avis = await Avis.find({ article: req.params.id })
            .populate('user', 'prenom avatar email');

        res.status(200).json(avis);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Trier les articles par prix
const getArticlesByPrice = async (req, res) => {
    try {
        const sortOrder = req.query.order === 'desc' ? -1 : 1;
        const articles = await Article.find()
            .sort({ price: sortOrder })
            .populate('user', 'prenom avatar email')
            .populate('avis');

        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Trier les articles par note moyenne
const getArticlesByRating = async (req, res) => {
    try {
        const articles = await Article.find()
            .populate('user', 'prenom avatar email')
            .populate({
                path: 'avis',
                populate: {
                    path: 'user',
                    select: 'prenom avatar email'
                }
            });

        // Calculer la note moyenne pour chaque article
        const articlesWithRating = articles.map(article => {
            const avisArray = article.avis || [];
            const totalRating = avisArray.reduce((sum, avis) => {
                if (avis.rating) {
                    return sum + avis.rating;
                }
                return sum;
            }, 0);
            const averageRating = avisArray.length > 0 ? totalRating / avisArray.length : 0;

            return {
                ...article.toObject(),
                averageRating: averageRating
            };
        });

        // Trier par note moyenne
        const sortOrder = req.query.order === 'asc' ? 1 : -1;
        articlesWithRating.sort((a, b) => (b.averageRating - a.averageRating) * sortOrder);

        res.status(200).json(articlesWithRating);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addArticle,
    getAllArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    getAvisByArticle,
    getArticlesByPrice,
    getArticlesByRating
};

