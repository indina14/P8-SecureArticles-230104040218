const Joi = require("joi");

const getArticles = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  status: Joi.string().valid("published", "draft"),
  tag: Joi.string(),
  q: Joi.string().allow(""),
  sortBy: Joi.string().default("createdAt"),
  order: Joi.string().valid("asc", "desc").default("desc"),
});

const createArticle = Joi.object({
  title: Joi.string().min(5).max(100).required(),
  content: Joi.string().min(10).required(),
  tags: Joi.array().items(Joi.string()),
  status: Joi.string().valid("published", "draft"),
});

// Karena ada dua schema, kita ekspor dalam objek
module.exports = {
  getArticles,
  createArticle
};