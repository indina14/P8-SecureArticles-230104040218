const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articles.controller');
const articleValidation = require('../utils/articles.validation');
const validate = require('../middlewares/validate.middleware');
const auth = require('../middlewares/auth.middleware');

// GET (Public)
router.get('/', validate(articleValidation.getArticles), articleController.getArticles);
router.get('/:id', articleController.getArticleById);

// POST, PUT, DELETE (Protected)
router.post('/', auth, validate(articleValidation.createArticle), articleController.createArticle);
router.put('/:id', auth, validate(articleValidation.createArticle), articleController.updateArticle);
router.delete('/:id', auth, articleController.deleteArticle);

// PASTIKAN BARIS INI ADA DAN BENAR
module.exports = router;