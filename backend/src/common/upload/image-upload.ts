import { BadRequestException } from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname } from "path";
import { randomUUID } from "crypto";

const ALLOWED_IMAGES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};
const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

export function imageUpload(field: string, folder: string) {
  return FileInterceptor(field, {
    storage: diskStorage({
      destination: `./public/assets/${folder}`,
      filename: (_req, file, cb) =>
        cb(null, `${randomUUID()}${ALLOWED_IMAGES[file.mimetype]}`),
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      const okType = file.mimetype in ALLOWED_IMAGES;
      const okExtension = ALLOWED_EXTENSIONS.includes(extname(file.originalname).toLowerCase());
      if (!okType || !okExtension) {
        return cb(new BadRequestException("Only JPG, PNG or WEBP  images are allowed"), false);
      }
      cb(null, true);
    },
  });
}
