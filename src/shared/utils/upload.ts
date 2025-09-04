import envConfig from 'config/envConfig';
import { r2Client } from './cloudFlare';
import { PutObjectCommand } from '@aws-sdk/client-s3';

const upload = async (file: Express.Multer.File) => {
  console.log('photo', file);
  const fileKey = `uploads/${Date.now()}-${file.originalname}`;
  const putObjectCommand = new PutObjectCommand({
    Bucket: envConfig().R2_BUCKET_NAME,
    Key: fileKey,
    Body: file.buffer, // <-- use the actual file buffer
    ContentType: file.mimetype, // <-- good practice, so R2 knows file type
  });

  await r2Client.send(putObjectCommand);

  return {
    url: `${envConfig().R2_PUBLIC_URL}${fileKey}`,
  };
};

export default upload;
