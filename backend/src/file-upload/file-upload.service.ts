import { S3Client } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";
import { getFileExtension } from "utils/fileUtils";
@Injectable()
export class FileUploadService {
  async upload(file: Express.Multer.File) {
    const bucketS3 = "seent";
    const extensionString = getFileExtension(file.originalname);
    const extension = extensionString ? `.${extensionString}` : "";
    const randomFileName = randomUUID() + extension;
    return await this.uploadS3(file.buffer, bucketS3, randomFileName);
  }

  async uploadS3(file: Buffer, bucket: string, name: string) {
    return new Upload({
      client: this.s3,
      params: { Bucket: bucket, Key: name, Body: file },
    }).done();
  }

  private readonly s3 = new S3Client({
    region: process.env.AWS_REGION || "us-west-1",
  });
}
