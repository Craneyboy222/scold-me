import { S3 } from 'aws-sdk';
import { Logger } from './logger';

const s3 = new S3();

export const uploadFile = async (bucketName: string, key: string, body: Buffer | string) => {
  try {
    const params = { Bucket: bucketName, Key: key, Body: body };
    await s3.upload(params).promise();
  } catch (error) {
    Logger.error(`S3 upload error: ${error.message}`);
  }
};

export const getFile = async (bucketName: string, key: string) => {
  try {
    const params = { Bucket: bucketName, Key: key };
    const data = await s3.getObject(params).promise();
    return data.Body;
  } catch (error) {
    Logger.error(`S3 get file error: ${error.message}`);
    return null;
  }
};