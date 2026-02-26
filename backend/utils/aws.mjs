import dotenv from "dotenv";
dotenv.config();
import {S3Client } from "@aws-sdk/client-s3";
 

export default new S3Client({
  region: "ap-south-1", // apna region
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_KEY,
  },
});