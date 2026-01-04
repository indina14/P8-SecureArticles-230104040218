const formatArticle = (article) => {
  // Jika article null/undefined, kembalikan null agar tidak crash
  if (!article) return null;

  return {
    id: article._id || article.id,
    title: article.title || "",
    slug: article.slug || "",
    content: article.content || "",
    tags: article.tags || [],
    status: article.status || "draft",
    author: article.author || "Anonymous",
    createdAt: article.createdAt,
    updatedAt: article.updatedAt,
    _links: {
      self: `/api/articles/${article._id || article.id}`,
    },
  };
};

const formatArticleList = (articles, meta) => {
  // PAKSA articles menjadi array kosong jika undefined/null
  const safeArticles = Array.isArray(articles) ? articles : [];
  
  // PAKSA meta menjadi objek dengan nilai default
  const safeMeta = meta || { total: 0, page: 1, limit: 10 };

  return {
    results: safeArticles.map((article) => formatArticle(article)).filter(item => item !== null),
    pagination: {
      total: safeMeta.total || 0,
      page: parseInt(safeMeta.page) || 1,
      limit: parseInt(safeMeta.limit) || 10,
      totalPages: Math.ceil((safeMeta.total || 0) / (safeMeta.limit || 10)) || 0,
    },
  };
};

module.exports = {
  formatArticle,
  formatArticleList,
};