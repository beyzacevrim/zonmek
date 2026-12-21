export class AppError extends Error {
  /**
   * @param {number} status
   * @param {string} message Kullanıcıya gösterilebilir mesaj
   * @param {object} [details]
   */
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
    this.expose = true;
  }
}

export const notFound = (msg = 'Kayıt bulunamadı') => new AppError(404, msg);
export const badRequest = (msg = 'Geçersiz istek', details) => new AppError(400, msg, details);
export const unauthorized = (msg = 'Oturum gerekli') => new AppError(401, msg);
export const forbidden = (msg = 'Bu işlem için yetkiniz yok') => new AppError(403, msg);
