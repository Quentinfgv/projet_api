const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    brand: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    avis: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Avis'
    }],
    picture: {
        type: String,
        required: true
    },
    img: {
        type: String,
        required: true
    },
    img1: {
        type: String,
        default: ''
    },
    img2: {
        type: String,
        default: ''
    },
    img3: {
        type: String,
        default: ''
    },
    img4: {
        type: String,
        default: ''
    },
    status: {
        type: Boolean,
        default: true
    },
    stock: {
        type: Number,
        required: true,
        min: 0,
        default: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Article', articleSchema);

