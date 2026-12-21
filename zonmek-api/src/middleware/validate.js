import { badRequest } from '../utils/AppError.js';

/**
 * Joi doğrulaması. Bilinmeyen alanlar atılır.
 * Doğrulanmış query `req.validQuery` olarak saklanır (Express 5'te req.query salt okunur).
 */
export const validate =
  (schema, source = 'body') =>
  (req, res, next) => {
    const { value, error } = schema.validate(req[source] ?? {}, {
      abortEarly: false,
      stripUnknown: true,
      convert: true,
    });
    if (error) {
      return next(
        badRequest(
          'Lütfen alanları kontrol edin',
          error.details.map((d) => ({ field: d.path.join('.'), message: d.message }))
        )
      );
    }
    if (source === 'query') req.validQuery = value;
    else if (source === 'params') req.validParams = value;
    else req[source] = value;
    next();
  };
