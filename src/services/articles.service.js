const articlesRepo = require('../repositories/articles.repo');
const logger = require('../utils/logger');

class ArticlesService {
  /**
   * Get all articles with pagination, filtering, and search
   */
  async getAllArticles(queryParams, user) {
    const {
      page = 1,
      limit = 10,
      status,
      tag,
      q,
      sortBy = 'createdAt',
      order = 'desc'
    } = queryParams;

    // Build filter
    const filter = {};

    // If user is not admin, only show published articles (unless viewing own drafts)
    if (!user || user.role !== 'admin') {
      filter.status = 'published';
    } else if (status) {
      filter.status = status;
    }

    // Tag filter
    if (tag) {
      filter.tags = { $in: [tag] };
    }

    // Search query
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } }
      ];
    }

    // Build sort
    const sort = {};
    sort[sortBy] = order === 'asc' ? 1 : -1;

    // Pagination
    const skip = (page - 1) * limit;

    // Execute query
    const [articles, total] = await Promise.all([
      articlesRepo.find(filter, sort, limit, skip),
      articlesRepo.count(filter)
    ]);

    logger.info('Articles retrieved', {
      count: articles.length,
      total,
      page,
      limit
    });

    return {
      results: articles,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Get article by ID
   */
  async getArticleById(id, user) {
    const article = await articlesRepo.findById(id);

    if (!article) {
      throw new Error('Article not found');
    }

    // Check access: published articles are public, drafts only for owner/admin
    if (article.status === 'draft') {
      if (!user || (user.userId !== article.author.toString() && user.role !== 'admin')) {
        throw new Error('Article not found');
      }
    }

    logger.info('Article retrieved', { articleId: id });

    return article;
  }

  /**
   * Create new article
   */
  async createArticle(articleData, userId) {
    // Add author
    const dataWithAuthor = {
      ...articleData,
      author: userId
    };

    const article = await articlesRepo.create(dataWithAuthor);

    logger.info('Article created', { articleId: article._id, userId });

    return article;
  }

  /**
   * Update article
   */
  async updateArticle(id, updateData, user) {
    const article = await articlesRepo.findById(id);

    if (!article) {
      throw new Error('Article not found');
    }

    // Check permission: owner or admin
    if (article.author.toString() !== user.userId && user.role !== 'admin') {
      throw new Error('You do not have permission to update this article');
    }

    // Don't allow changing author
    delete updateData.author;

    const updatedArticle = await articlesRepo.update(id, updateData);

    logger.info('Article updated', { articleId: id, userId: user.userId });

    return updatedArticle;
  }

  /**
   * Delete article
   */
  async deleteArticle(id, user) {
    const article = await articlesRepo.findById(id);

    if (!article) {
      throw new Error('Article not found');
    }

    // Only admin can delete
    if (user.role !== 'admin') {
      throw new Error('Only administrators can delete articles');
    }

    await articlesRepo.delete(id);

    logger.info('Article deleted', { articleId: id, userId: user.userId });

    return { deleted: true };
  }
}

module.exports = new ArticlesService();