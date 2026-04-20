import { Types } from 'mongoose';

export const createArticle = async (payload) => {
  const article = await Article.create(payload);
  return article;
};

export const getArticles = async (query) => {
  const { page = 1, limit = 10, tag, published, search, sortBy = 'createdAt', order = 'desc' } = query;

  const filters = {};

  if (tag) {
    filters.tags = tag.toLowerCase();
  }

  if (published !== undefined) {
    filters.published = published === 'true';
  }

  if (search) {
    filters.$text = { $search: search };
  }

  const skip = (page - 1) * limit;
  const sortOrder = order === 'asc' ? 1 : -1;

  const [items, total] = await Promise.all([
    Article.find(filters)
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(limit),
    Article.countDocuments(filters)
  ]);

  return {
    items,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const getArticleById = async (id) => {
  if (!Types.ObjectId.isValid(id)) {
    throw new ApiError(StatusCodes.BAD_REQUEST, 'Invalid article ID');
  }

  const article = await Article.findById(id);

  if (!article) {
    throw new ApiError(StatusCodes.NOT_FOUND, 'Article not found');
  }

  return article;
};

export const updateArticleById = async (id, payload) => {
  if (!Types.ObjectId.isValid(id)) {
    throw new ApiError(StatusCodes.BAD_REQUEST, 'Invalid article ID');
  }

  const article = await Article.findById(id);

  if (!article) {
    throw new ApiError(StatusCodes.NOT_FOUND, 'Article not found');
  }

  Object.assign(article, payload);
  await article.save();
  return article;
};

export const deleteArticleById = async (id) => {
  if (!Types.ObjectId.isValid(id)) {
    throw new ApiError(StatusCodes.BAD_REQUEST, 'Invalid article ID');
  }

  const article = await Article.findByIdAndDelete(id);

  if (!article) {
    throw new ApiError(StatusCodes.NOT_FOUND, 'Article not found');
  }

  return article;
};