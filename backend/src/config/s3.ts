import { S3Client } from '@aws-sdk/client-s3';

const region = process.env.AWS_REGION;
const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;

if (!region || !accessKeyId || !secretAccessKey) {
  throw new Error('AWS configuration is missing');
}

export const s3Client = new S3Client({
  region,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

const bucket = process.env.AWS_S3_BUCKET;

if (!bucket) {
  throw new Error('AWS_S3_BUCKET is missing');
}

export const S3_BUCKET: string = bucket;

// S3Client	Клиент для взаимодействия с AWS S3
// region	Регион нашего Bucket
// credentials	Данные для авторизации
// S3_BUCKET	Название нашего хранилища