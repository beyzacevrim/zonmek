// Testler ayrı veritabanında çalışır; geliştirme verisine dokunulmaz.
process.env.NODE_ENV = 'test';
process.env.MONGO_URI = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/zonmek_test';
process.env.JWT_SECRET = 'test-secret-'.padEnd(64, 'x');
process.env.UPLOAD_DIR = 'tests/.uploads';
process.env.STORAGE_PROVIDER = 'local';
process.env.SMTP_HOST = '';
