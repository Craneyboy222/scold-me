import AWS from 'aws-sdk';
import { logger } from '../utils/logger';

const s3 = new AWS.S3({
  accessKeyId: 'your-access-key-id',
  secretAccessKey: 'your-secret-access-key',
});

export class FileService {
  async uploadFile(buffer: Buffer, name: string, type: string) {
    const params = {
      Bucket: 'your-bucket-name',
      Key: name,
      Body: buffer,
      ContentType: type,
    };

    try {
      const data = await s3.upload(params).promise();
      return data.Location;
    } catch (error) {
      logger.error(`Error uploading file: ${error.message}`);
      throw error;
    }
  }
}
