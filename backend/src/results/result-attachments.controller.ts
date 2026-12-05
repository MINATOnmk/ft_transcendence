import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  Res,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  ParseUUIDPipe,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname, resolve } from "path";
import { randomUUID } from "crypto";
import type { Response } from "express";
import { ResultAttachmentsService, RESULT_UPLOAD_DIR } from "./result-attachments.service.js";
import { CreateResultAttachmentDto } from "./dto/create-result-attachment.dto.js";
import { UpdateResultAttachmentDto } from "./dto/update-result-attachment.dto.js";
import { RolesGuard } from "../auth/guards/roles.guard.js";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard.js";
import { UserRole } from "@/common/enums/role.enum.js";
import { Roles } from "@/common/decorators/roles.decorator.js";

const ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const fileUpload = FileInterceptor("file", {
  storage: diskStorage({
    destination: RESULT_UPLOAD_DIR,
    filename: (_req, file, cb) =>
      cb(null, `${randomUUID()}${extname(file.originalname)}`),
  }),
  fileFilter: (_req, file, cb) => cb(null, ALLOWED_TYPES.includes(file.mimetype)),
  limits: { fileSize: 10 * 1024 * 1024 },
});

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("result-attachments")
export class ResultAttachmentsController {
  constructor(private readonly resultAttachmentsService: ResultAttachmentsService) {}

  @Post("result/:resultId")
  @Roles(UserRole.DOCTOR)
  @UseInterceptors(fileUpload)
  create(
    @Param("resultId", ParseUUIDPipe) resultId: string,
    @Body() createResultAttachmentDto: CreateResultAttachmentDto,
    @Req() req: { user: { userId: string; role: UserRole } },
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.resultAttachmentsService.create(
      resultId,
      file,
      createResultAttachmentDto,
      req.user,
    );
  }

  @Get("result/:resultId")
  findAll(
    @Param("resultId", ParseUUIDPipe) resultId: string,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.resultAttachmentsService.findAll(resultId, req.user);
  }

  @Get(":id/file")
  async download(
    @Param("id", ParseUUIDPipe) id: string,
    @Req() req: { user: { userId: string; role: UserRole } },
    @Res() res: Response,
  ) {
    const attachment = await this.resultAttachmentsService.findOne(id, req.user);
    if (attachment.file_type) res.type(attachment.file_type);
    res.sendFile(resolve(attachment.file_url), (error) => {
      if (error && !res.headersSent) {
        res.status(404).json({ message: "file not found" });
      }
    });
  }

  @Patch(":id")
  @Roles(UserRole.DOCTOR)
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateResultAttachmentDto: UpdateResultAttachmentDto,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.resultAttachmentsService.update(id, updateResultAttachmentDto, req.user);
  }

  @Delete(":id")
  @Roles(UserRole.DOCTOR)
  remove(
    @Param("id", ParseUUIDPipe) id: string,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.resultAttachmentsService.remove(id, req.user);
  }
}
