import { BadRequestException } from "@nestjs/common";
import { checkedFileInterceptor } from "./check-file-content.js";
import { randomUUID } from "crypto";
import { RESULT_UPLOAD_DIR } from "@/results/result-attachments.service.js";
import { diskStorage } from "multer";

const ALLOWED_TYPES: Record<string, string> = {
  "application/pdf": ".pdf",
  "image/jpeg": ".jpg",
  "image/png": ".png",
};

export const resultFileUpload = checkedFileInterceptor("file", {
  storage: diskStorage({
    destination: RESULT_UPLOAD_DIR,
    filename: (_req, file, cb) =>
      cb(null, `${randomUUID()}${ALLOWED_TYPES[file.mimetype]}`),
  }),
  fileFilter: (_req, file, cb) => {
    if (!Object.keys(ALLOWED_TYPES).includes(file.mimetype)) {
      return cb(new BadRequestException("Only PDF, JPG or PNG files are allowed"), false);
    }
    cb(null, true);
  },
  limits: { fileSize: 10 * 1024 * 1024 },
});