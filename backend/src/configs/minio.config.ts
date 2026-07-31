import { Client } from 'minio'

export const MINIO_CLIENT = new Client({
  endPoint: 'localhost',
  port: 9000,
  useSSL: false,
  accessKey: 'minioadmin',
  secretKey: 'minioadmin',
});

export const BUCKET_NAME = 'bucket-nestjs-practice';