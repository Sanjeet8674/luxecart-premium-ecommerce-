import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export async function uploadImage(
  file: string,
  folder = "luxecart/products"
): Promise<{ url: string; publicId: string }> {
  const result = await cloudinary.uploader.upload(file, {
    folder,
    resource_type: "image",
    quality: "auto",
    fetch_format: "auto",
  });
  return { url: result.secure_url, publicId: result.public_id };
}

export async function uploadMultipleImages(
  files: string[],
  folder = "luxecart/products"
): Promise<{ url: string; publicId: string }[]> {
  const uploads = files.map((file) => uploadImage(file, folder));
  return Promise.all(uploads);
}

export async function deleteImage(publicId: string): Promise<void> {
  await cloudinary.uploader.destroy(publicId);
}

export { cloudinary };
