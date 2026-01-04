const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 200
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    content: {
      type: String,
      required: true,
      minlength: 10
    },
    tags: {
      type: [String],
      default: []
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft'
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false // Will be set from JWT
    }
  },
  {
    timestamps: true
  }
);

// Auto-generate slug from title
articleSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }
  next();
});

const Article = mongoose.model('Article', articleSchema);

class ArticlesRepository {
  async create(articleData) {
    const article = new Article(articleData);
    return article.save();
  }

  async find(filter = {}, sort = {}, limit = 10, skip = 0) {
    return Article.find(filter)
      .populate('author', 'username email')
      .sort(sort)
      .limit(limit)
      .skip(skip)
      .exec();
  }

  async findById(id) {
    return Article.findById(id)
      .populate('author', 'username email')
      .exec();
  }

  async update(id, updateData) {
    return Article.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    })
      .populate('author', 'username email')
      .exec();
  }

  async delete(id) {
    return Article.findByIdAndDelete(id).exec();
  }

  async count(filter = {}) {
    return Article.countDocuments(filter).exec();
  }

  async findBySlug(slug) {
    return Article.findOne({ slug })
      .populate('author', 'username email')
      .exec();
  }
}

module.exports = new ArticlesRepository();