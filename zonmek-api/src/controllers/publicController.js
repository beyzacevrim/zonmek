import mongoose from 'mongoose';
import { Category, Product, Slide, Sector, getSettings } from '../models/index.js';
import { notFound } from '../utils/AppError.js';

const pick = (s) => {
  const o = s.toObject();
  delete o.notifyEmail;
  delete o._id;
  delete o.__v;
  delete o.key;
  return o;
};

export async function site(req, res) {
  const [settings, categories, sectors] = await Promise.all([
    getSettings(),
    Category.find({ active: true }).sort({ order: 1 }).select('-__v').lean(),
    Sector.find({ active: true }).sort({ order: 1 }).select('-__v').lean(),
  ]);
  res.set('Cache-Control', 'public, max-age=60');
  res.json({ settings: pick(settings), categories, sectors });
}

export async function slides(req, res) {
  const items = await Slide.find({ active: true }).sort({ order: 1 }).select('-__v').lean();
  res.set('Cache-Control', 'public, max-age=60');
  res.json({ items });
}

export async function products(req, res) {
  const { category, featured } = req.validQuery;
  const filter = { active: true };
  if (category) {
    const cat = await Category.findOne({ slug: category, active: true }).lean();
    if (!cat) return res.json({ items: [] });
    filter.category = cat._id;
  }
  if (featured === 'true') filter.featured = true;
  const items = await Product.find(filter)
    .sort({ order: 1 })
    .select('-__v -description -ingredients -allergens')
    .populate('category', 'name slug')
    .lean();
  res.set('Cache-Control', 'public, max-age=60');
  res.json({ items });
}

export async function product(req, res) {
  const item = await Product.findOne({ slug: req.validParams.slug, active: true })
    .select('-__v')
    .populate('category', 'name slug')
    .lean();
  if (!item) throw notFound('Ürün bulunamadı');
  const related = await Product.find({ category: item.category?._id, active: true, _id: mongoose.trusted({ $ne: item._id }) })
    .sort({ order: 1 })
    .limit(4)
    .select('name slug images shortDescription weight')
    .lean();
  res.json({ item, related });
}
