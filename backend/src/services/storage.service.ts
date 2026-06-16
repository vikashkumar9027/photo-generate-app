import cloudinary from 'cloudinary';

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const storageService = {
  async uploadImage(base64: string, folder: string) {
    const buffer = Buffer.from(base64, 'base64');
    return new Promise<any>((resolve, reject) => {
      const uploadStream = cloudinary.v2.uploader.upload_stream({ folder, resource_type: 'image' }, (error, result) => {
        if (error) return reject(error);
        resolve(result);
      });
      uploadStream.end(buffer);
    });
  },
};
