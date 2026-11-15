import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  Query,
  UseInterceptors,
  UploadedFile,
} from "@nestjs/common";
import { ClinicAdminService } from "./clinic-admin.service.js";
import { CreateClinicAdminDto } from "./dto/create-clinic-admin.dto.js";
import { UpdateClinicAdminDto } from "./dto/update-clinic-admin.dto.js";
import { RegisterClinicAdminDto } from "./dto/register-clinic-admin.dto.js";
import { PaginationDto } from "../common/dtos/pagination.dto.js";
import { diskStorage } from "multer";
import { extname } from "path";
import { randomUUID } from "crypto";
import { FileInterceptor } from "@nestjs/platform-express";

const pictureUpload = FileInterceptor("picture", {
  storage: diskStorage({
    destination: "./public/assets/profiles/clinic-admins",
    filename: (_req, file, cb) =>
      cb(null, `${randomUUID()}${extname(file.originalname)}`),
  }),
  //   fileFilter: (_req, file, cb) => cb(null, file.mimetype.startsWith("image/")), // images only
});

@Controller("clinic-admin")
export class ClinicAdminController {
  constructor(private readonly clinicAdminService: ClinicAdminService) {}

  @Post()
  @UseInterceptors(pictureUpload)
  create(
    @Body() dto: CreateClinicAdminDto,
    @UploadedFile() picture?: Express.Multer.File,
  ) {
    if (picture)
      dto.photo_url = `/public/assets/profiles/clinic-admins/${picture.filename}`;
    return this.clinicAdminService.create(dto);
  }

  @Post("register")
  register(@Body() dto: RegisterClinicAdminDto) {
    return this.clinicAdminService.register(dto);
  }

  @Get()
  findAll() {
    return this.clinicAdminService.findAll();
  }

  @Get("pagination")
  findWhitPagination(@Query() dto : PaginationDto) {
    return this.clinicAdminService.findWhitPagination(dto);
  }

  @Get(":id")
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.clinicAdminService.findOne(id);
  }

  @Get("user/:id")
  findOneByUserId(@Param("id", ParseUUIDPipe) id: string) {
    return this.clinicAdminService.findOneByUserId(id);
  }

  @Patch(":id")
  @UseInterceptors(pictureUpload)
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateClinicAdminDto,
    @UploadedFile() picture?: Express.Multer.File,
  ) {
    if (picture)
      dto.photo_url = `/public/assets/profiles/clinic-admins/${picture.filename}`;
    return this.clinicAdminService.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.clinicAdminService.remove(id);
  }
}
