const mongoose = require("mongoose");
const slugify = require("slugify");

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    content: { type: String, required: true },
    tags: [{ type: String }],
    status: { 
      type: String, 
      enum: ["draft", "published"], 
      default: "draft" 
    },
    author: { type: String, default: "Anonymous" }
  },
  { timestamps: true }
);

// Middleware untuk membuat slug otomatis sebelum save
articleSchema.pre("save", async function () {
  // JANGAN pakai parameter 'next' jika menggunakan async function
  if (this.isModified("title")) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
});

const Article = mongoose.model("Article", articleSchema);

module.exports = Article;