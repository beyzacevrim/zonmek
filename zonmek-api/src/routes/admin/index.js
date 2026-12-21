import { Router } from 'express';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { imageUpload } from '../../middleware/upload.js';
import { uploadLimiter } from '../../middleware/rateLimit.js';
import { idParam, listQuery } from '../../validators/common.js';
import * as S from '../../validators/schemas.js';
import { crud } from '../../controllers/crudFactory.js';
import * as admin from '../../controllers/adminController.js';
import * as msg from '../../controllers/messageController.js';
import * as users from '../../controllers/userController.js';
import { Product, Category, Slide, Sector } from '../../models/index.js';
import { badRequest } from '../../utils/AppError.js';

const r = Router();
r.use(requireAuth);
// Yönetim verisi asla önbelleğe alınmasın
r.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

r.get('/dashboard', admin.dashboard);
r.post('/uploads', uploadLimiter, imageUpload, admin.upload);
r.get('/settings', admin.getSettingsAdmin);
r.put('/settings', validate(S.settings.update), admin.updateSettings);

/** Standart CRUD rotalarını bağlar */
function mount(path, controller, schema, listSchema = listQuery) {
  r.get(`/${path}`, validate(listSchema, 'query'), controller.list);
  r.put(`/${path}/reorder`, validate(S.reorder), controller.reorder);
  r.get(`/${path}/:id`, validate(idParam, 'params'), controller.get);
  r.post(`/${path}`, validate(schema), controller.create);
  r.put(`/${path}/:id`, validate(idParam, 'params'), validate(schema), controller.update);
  r.delete(`/${path}/:id`, validate(idParam, 'params'), controller.remove);
}

mount(
  'products',
  crud({ Model: Product, slugFrom: 'name', images: (d) => d.images || [], populate: { path: 'category', select: 'name slug' } }),
  S.products.upsert,
  S.products.adminList
);
mount(
  'categories',
  crud({
    Model: Category,
    slugFrom: 'name',
    beforeDelete: async (doc) => {
      const n = await Product.countDocuments({ category: doc._id });
      if (n) throw badRequest(`Bu kategoride ${n} ürün var. Önce ürünleri başka kategoriye taşıyın.`);
    },
  }),
  S.categories.upsert
);
mount('slides', crud({ Model: Slide, images: (d) => [d.image] }), S.slides.upsert);
mount('sectors', crud({ Model: Sector, slugFrom: 'title', images: (d) => [d.image] }), S.sectors.upsert);

r.get('/messages', validate(S.messages.list, 'query'), msg.list);
r.get('/messages/:id', validate(idParam, 'params'), msg.get);
r.patch('/messages/:id', validate(idParam, 'params'), validate(S.messages.update), msg.update);
r.delete('/messages/:id', requireRole('admin'), validate(idParam, 'params'), msg.remove);

r.get('/users', requireRole('admin'), users.list);
r.post('/users', requireRole('admin'), validate(S.users.create), users.create);
r.put('/users/:id', requireRole('admin'), validate(idParam, 'params'), validate(S.users.update), users.update);
r.delete('/users/:id', requireRole('admin'), validate(idParam, 'params'), users.remove);

export default r;
