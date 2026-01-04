const articleService = require("../services/articles.service");

// Ambil semua artikel
const getArticles = async (req, res, next) => {
  try {
    const result = await articleService.getArticles(req.query);
    res.status(200).json({
      success: true,
      data: result.articles,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
};

// Ambil satu artikel
const getArticleById = async (req, res, next) => {
  try {
    const article = await articleService.getArticleById(req.params.id);
    res.status(200).json({ success: true, data: article });
  } catch (error) {
    next(error);
  }
};

// Buat artikel
const createArticle = async (req, res, next) => {
  try {
    const article = await articleService.createArticle(req.body);
    res.status(201).json({ success: true, data: article });
  } catch (error) {
    next(error);
  }
};

// Update artikel
const updateArticle = async (req, res, next) => {
  try {
    const article = await articleService.updateArticle(req.params.id, req.body);
    res.status(200).json({ success: true, data: article });
  } catch (error) {
    next(error);
  }
};

// Hapus artikel
const deleteArticle = async (req, res, next) => {
  try {
    await articleService.deleteArticle(req.params.id);
    res.status(200).json({ success: true, message: "Article deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle
};