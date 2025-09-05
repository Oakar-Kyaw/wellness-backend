import { S3Client } from '@aws-sdk/client-s3';
import envConfig from 'config/envConfig';

export const r2Client = new S3Client({
  region: 'auto', // Cloudflare R2 requires "auto"
  endpoint: envConfig().R2_ENDPOINT as string, // R2 endpoint
  credentials: {
    accessKeyId: envConfig().R2_ACCESS_KEY_ID as string,
    secretAccessKey: envConfig().R2_SECRET_ACCESS_KEY as string,
  },
});
