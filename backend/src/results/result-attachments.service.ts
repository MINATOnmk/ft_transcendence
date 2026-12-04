import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { unlink } from "fs/promises";
import { resolve } from "path";
import { ResultAttachment } from "./entities/result-attachment.entity.js";
import { CreateResultAttachmentDto } from "./dto/create-result-attachment.dto.js";
import { UpdateResultAttachmentDto } from "./dto/update-result-attachment.dto.js";
import { ResultsService } from "./results.service.js";
import { UserRole } from "@/common/enums/role.enum.js";


export const RESULT_UPLOAD_DIR = "./uploads/results";

@Injectable()
export class ResultAttachmentsService {
  constructor(
    @InjectRepository(ResultAttachment)
    private readonly attachmentRepository: Repository<ResultAttachment>,
    private readonly resultsService: ResultsService,
  ) {}

  private async deleteFile(path: string) {
    await unlink(resolve(path)).catch(() => undefined);
  }

  async create(
    resultId: string,
    file: Express.Multer.File | undefined,
    dto: CreateResultAttachmentDto,
    caller: { userId: string; role: UserRole },
  ) {
    if (!file) {
      throw new BadRequestException("file is required (pdf, jpeg, png or webp)");
    }
    try {
      await this.resultsService.findOwn(resultId, caller);
    } catch (error) {
      await this.deleteFile(file.path);
      throw error;
    }
    const attachment = this.attachmentRepository.create({
      result_id: resultId,
      file_url: `${RESULT_UPLOAD_DIR}/${file.filename}`,
      file_type: file.mimetype,
      title: dto.title ?? file.originalname,
    });
    return await this.attachmentRepository.save(attachment);
  }

  async findAll(resultId: string, caller: { userId: string; role: UserRole }) {
    await this.resultsService.findOne(resultId, caller);
    return await this.attachmentRepository.find({
      where: { result_id: resultId },
      order: { created_at: "ASC" },
    });
  }

  async findOne(id: string, caller: { userId: string; role: UserRole }) {
    const attachment = await this.attachmentRepository.findOne({ where: { id } });
    if (!attachment) {
      throw new NotFoundException("attachment not found");
    }
    await this.resultsService.findOne(attachment.result_id, caller);
    return attachment;
  }

  private async findOwn(id: string, caller: { userId: string; role: UserRole }) {
    const attachment = await this.attachmentRepository.findOne({ where: { id } });
    if (!attachment) {
      throw new NotFoundException("attachment not found");
    }
    await this.resultsService.findOwn(attachment.result_id, caller);
    return attachment;
  }

  async update(
    id: string,
    dto: UpdateResultAttachmentDto,
    caller: { userId: string; role: UserRole },
  ) {
    const attachment = await this.findOwn(id, caller);
    attachment.title = dto.title;
    return await this.attachmentRepository.save(attachment);
  }

  async remove(id: string, caller: { userId: string; role: UserRole }) {
    const attachment = await this.findOwn(id, caller);
    await this.attachmentRepository.remove(attachment);
    await this.deleteFile(attachment.file_url);
    return attachment;
  }
}
