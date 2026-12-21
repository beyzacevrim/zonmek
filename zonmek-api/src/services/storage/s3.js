import { env } from '../../config/env.js';

let client;
async function getClient() {
  if (client) return client;
  const { S3Client } = await import('@aws-sdk/client-s3');
  client = new S3Client({
    region: env.S3_REGION,
    endpoint: env.S3_ENDPOINT || undefined,
    forcePathStyle: Boolean(env.S3_ENDPOINT),
    credentials:
      env.S3_ACCESS_KEY_ID && env.S3_SECRET_ACCESS_KEY
        ? { accessKeyId: env.S3_ACCESS_KEY_ID, secretAccessKey: env.S3_SECRET_ACCESS_KEY }
        : undefined,
  });
  return client;
}

export const s3Storage = {
  async put(key, buffer, contentType) {
    const { PutObjectCommand } = await import('@aws-sdk/client-s3');
    const c = await getClient();
    await c.send(
      new PutObjectCommand({
        Bucket: env.S3_BUCKET,
        Key: key,
        Body: buffer,
        ContentType: contentType,
        CacheControl: 'public, max-age=31536000, immutable',
      })
    );
    return `${env.S3_PUBLIC_URL.replace(/\/$/, '')}/${key}`;
  },
  async remove(key) {
    const { DeleteObjectCommand } = await import('@aws-sdk/client-s3');
    const c = await getClient();
    await c.send(new DeleteObjectCommand({ Bucket: env.S3_BUCKET, Key: key }));
  },
};
