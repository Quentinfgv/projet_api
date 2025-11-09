const Avis = require('../models/Avis');
const Article = require('../models/Article');

// Ajouter un avis
const addAvis = async (req, res) => {
    try {
        const avis = new Avis(req.body);
        await avis.save();

        // Ajouter l'avis à l'article
        await Article.findByIdAndUpdate(
            req.body.article,
            { $push: { avis: avis._id } }
        );

        // Populate pour retourner les informations complètes
        await avis.populate('user', 'prenom avatar email');
        await avis.populate('article', 'name');

        res.status(201).json(avis);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Lire tous les avis
const getAllAvis = async (req, res) => {
    try {
        const avis = await Avis.find()
            .populate('user', 'prenom avatar email')
            .populate('article', 'name');
        res.status(200).json(avis);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Lire un avis par son ID
const getAvisById = async (req, res) => {
    try {
        const avis = await Avis.findById(req.params.id)
            .populate('user', 'prenom avatar email')
            .populate('article', 'name');
        if (!avis) {
            return res.status(404).json({ error: 'Avis non trouvé' });
        }
        res.status(200).json(avis);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Récupérer les avis d'un article
const getAvisByArticle = async (req, res) => {
    try {
        const avis = await Avis.find({ article: req.params.articleId })
            .populate('user', 'prenom avatar email')
            .populate('article', 'name');
        res.status(200).json(avis);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Modifier un avis
const updateAvis = async (req, res) => {
    try {
        const avis = await Avis.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )
            .populate('user', 'prenom avatar email')
            .populate('article', 'name');

        if (!avis) {
            return res.status(404).json({ error: 'Avis non trouvé' });
        }
        res.status(200).json(avis);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Supprimer un avis
const deleteAvis = async (req, res) => {
    try {
        const avis = await Avis.findById(req.params.id);
        if (!avis) {
            return res.status(404).json({ error: 'Avis non trouvé' });
        }

        // Retirer l'avis de l'article
        await Article.findByIdAndUpdate(
            avis.article,
            { $pull: { avis: avis._id } }
        );

        await Avis.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Avis supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addAvis,
    getAllAvis,
    getAvisById,
    getAvisByArticle,
    updateAvis,
    deleteAvis
};

