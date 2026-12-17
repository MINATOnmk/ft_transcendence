import { BadRequestException } from "@nestjs/common";
import { diskStorage } from "multer";
import { extname } from "path";
import { randomUUID } from "crypto";
import { checkedFileInterceptor } from "./check-file-content.js";

const ALLOWED_IMAGES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};
const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

export function imageUpload(field: string, folder: string) {
  return checkedFileInterceptor(field, {
    storage: diskStorage({
      destination: `./public/assets/${folder}`,
      filename: (_req, file, cb) =>
        cb(null, `${randomUUID()}${ALLOWED_IMAGES[file.mimetype]}`),
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      const okType = Object.keys(ALLOWED_IMAGES).includes(file.mimetype);
      const okExtension = ALLOWED_EXTENSIONS.includes(extname(file.originalname).toLowerCase());
      if (!okType || !okExtension) {
        return cb(new BadRequestException("Only JPG, PNG or WEBP  images are allowed"), false);
      }
      cb(null, true);
    },
  });
}
