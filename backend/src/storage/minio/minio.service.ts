import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { Client } from "minio";
import { BUCKET_NAME, MINIO_CLIENT } from "../../configs/minio.config";

@Injectable()
export class MinioService implements OnModuleInit {
  private readonly logger = new Logger(MinioService.name)
  private readonly minioClient: Client = MINIO_CLIENT

  async onModuleInit(): Promise<void> {
    await this.initBucket()
  }

  get client(): Client {
    return this.minioClient
  }

  private async setBucketPublic(): Promise<void> {
    const policy = {
      Version: '2012-10-17',
      Statement: [
        {
          Effect: 'Allow',
          Principal: {
            AWS: ['*'],
          },
          Action: ['s3:GetObject'],
          Resource: [`arn:aws:s3:::${BUCKET_NAME}/*`],
        },
      ],
    }

    try {
      await this.client.setBucketPolicy(
        BUCKET_NAME,
        JSON.stringify(policy)
      )

      this.logger.log(`Bucket ${BUCKET_NAME} is now public`)
    } catch (error) {
      this.logger.error(`Failed to set bucket policy: ${error instanceof Error ? error.message : String(error)}`)
    }
  }


  private async initBucket(): Promise<void> {
    try {
      const exists = await this.client.bucketExists(BUCKET_NAME)

      if (!exists) {
        this.logger.error(`Bucket "${BUCKET_NAME}" does not exist`)
        return
      }

      await this.setBucketPublic()
      this.logger.log(`MinIO bucket "${BUCKET_NAME}" initialized successfully.`);
    } catch (error) {
      this.logger.error(`Failed to init bucket "${BUCKET_NAME}": ${error instanceof Error ? error.message : String(error)}`)
    }
  }
}