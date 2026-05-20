import AWS from 'aws-sdk';
import dotenv from 'dotenv';

dotenv.config();

const s3 = new AWS.S3({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    endpoint: process.env.AWS_ENDPOINT, // For R2 or other S3-compatible storage
    s3ForcePathStyle: true,
    signatureVersion: 'v4',
});

export class StorageService {
    async uploadAsset(key: string, body: Buffer | string, contentType: string): Promise<string> {
        console.log(`Uploading asset to storage: ${key}...`);

        if (!process.env.AWS_ACCESS_KEY_ID) {
            console.warn('AWS credentials not found, returning mock storage url');
            return `https://mock-storage.com/${key}`;
        }

        const bucketName = process.env.AWS_BUCKET_NAME || 'contentai-assets';

        await s3.putObject({
            Bucket: bucketName,
            Key: key,
            Body: body,
            ContentType: contentType,
            ACL: 'public-read',
        }).promise();

        return `${process.env.CD_BASE_URL || 'https://assets.contentai.com'}/${key}`;
    }

    async getSignedUrl(key: string): Promise<string> {
        if (!process.env.AWS_ACCESS_KEY_ID) {
            return `https://mock-storage.com/${key}?signed=true`;
        }

        return s3.getSignedUrlPromise('getObject', {
            Bucket: process.env.AWS_BUCKET_NAME || 'contentai-assets',
            Key: key,
            Expires: 3600,
        });
    }
}

export const storageService = new StorageService();
