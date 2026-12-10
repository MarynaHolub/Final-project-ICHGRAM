
import { DeleteObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { createPresignedPost } from '@aws-sdk/s3-presigned-post';
import { randomUUID } from 'crypto';

import { s3Client, S3_BUCKET } from '../config/s3.js';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const allowedTypes = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
} as const;

export type ImageFolder = 'avatars' | 'posts';
export type ImageContentType = keyof typeof allowedTypes;

export const generateUploadUrl = async (
  folder: ImageFolder,
  contentType: ImageContentType,
  userId: string,
) => {
  const extension = allowedTypes[contentType];
  const key = `${folder}/${userId}/${randomUUID()}.${extension}`;

  const { url, fields } = await createPresignedPost(s3Client, {
    Bucket: S3_BUCKET,
    Key: key,
    Expires: 300,
    Fields: {
      'Content-Type': contentType,
    },
    Conditions: [
      ['content-length-range', 1, MAX_FILE_SIZE],
      ['eq', '$Content-Type', contentType],
    ],
  });

  return {
    url,
    fields,
    key,
  };
};

export const deleteImage = async (key: string): Promise<void> => {
  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: S3_BUCKET,
      Key: key,
    }),
  );
};

export const generateDownloadUrl = async (
  key: string,
): Promise<string> => {
  return getSignedUrl(
    s3Client,
    new GetObjectCommand({
      Bucket: S3_BUCKET,
      Key: key,
    }),
    { expiresIn: 900 },
  );
};