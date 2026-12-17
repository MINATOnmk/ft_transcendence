import { BadRequestException, CallHandler, ExecutionContext, mixin } from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import type { MulterOptions } from "@nestjs/platform-express/multer/interfaces/multer-options.interface.js";
import { open, unlink } from "fs/promises";

const SIGNATURES: Record<string, string> = {
  "application/pdf": "255044462d", // "%PDF-"
  "image/png": "89504e470d0a1a0a",
  "image/jpeg": "ffd8ff",
  "image/webp": "52494646",
};

async function hasRealType(file: Express.Multer.File): Promise<boolean> {
  const firstBytes = Buffer.alloc(12);
  const fileHandle = await open(file.path, "r");
  await fileHandle.read(firstBytes, 0, 12, 0);
  await fileHandle.close();

  const hex = firstBytes.toString("hex");

  if (file.mimetype === "image/webp" && hex.slice(16, 24) !== "57454250") {
    return false;
  }
  return hex.startsWith(SIGNATURES[file.mimetype]);
}

export function checkedFileInterceptor(field: string, options: MulterOptions) {
  const MulterInterceptor = FileInterceptor(field, options);

  class CheckedFileInterceptor extends MulterInterceptor {
    async intercept(context: ExecutionContext, next: CallHandler) {
      const result = await super.intercept(context, next);

      const file = context.switchToHttp().getRequest().file;
      if (file && !(await hasRealType(file))) {
        await unlink(file.path);
        throw new BadRequestException("The file content does not match its type.");
      }

      return result;
    }
  }

  return mixin(CheckedFileInterceptor);
}
