import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  Query,
  ParseUUIDPipe,
} from "@nestjs/common";
import { ClinicService } from "./clinic.service.js";
import { CreateClinicDto } from "./dto/clinic-dto/create-clinic.dto.js";
import { UpdateClinicDto } from "./dto/clinic-dto/update-clinic.dto.js";
import { CitiesService } from "./cities.service.js";
import { FileInterceptor } from "@nestjs/platform-express";
// import { Express } from "express";
import { diskStorage } from "multer";
import { extname } from "path";
import { randomUUID } from "crypto";
import { PaginationDto } from "@/common/dtos/pagination.dto.js";
import { Clinic } from "./entities/clinic.entity.js";

const logoUpload = FileInterceptor("logo", {
  storage: diskStorage({
    destination: "./public/assets/logos",
    filename: (_req, file, cb) =>
      cb(null, `${randomUUID()}${extname(file.originalname)}`),
  }),
  //   fileFilter: (_req, file, cb) => cb(null, file.mimetype.startsWith("image/")), // images only
});

@Controller("clinic")
export class ClinicController {
  constructor(
    private readonly clinicService: ClinicService,
    private readonly citiesService: CitiesService,
  ) {}

  @Post()
  @UseInterceptors(logoUpload)
  create(
    @Body() dto: CreateClinicDto,
    @UploadedFile() logo?: Express.Multer.File,
  ) {
    if (logo) dto.logo_url = `/public/assets/logos/${logo.filename}`;

    // if (typeof dto.specialtyIds === "string") {
    //   try {
    //     dto.specialtyIds = JSON.parse(dto.specialtyIds);
    //     console.log("Parsed specialtyIds:", dto.specialtyIds);
    //   } catch {
    //     dto.specialtyIds = [];
    //   }
    // }

    console.log(dto);
    return this.clinicService.create(dto);
  }

  @Get()
  findAll() {
    return this.clinicService.findAll();
  }

  @Get("pagination")
  findWhitPagination(@Query() dto: PaginationDto): Promise<Clinic[]> {
    return this.clinicService.findWhitPagination(dto);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.clinicService.findOne(id);
  }

  @Get("byAdmin/:id")
  findOneByAdminId(@Param("id") id: string) {
    return this.clinicService.findOneByAdminId(id);
  }

  @Patch(":id")
  @UseInterceptors(logoUpload)
  update(
    @Param("id") id: string,
    @Body() dto: UpdateClinicDto,
    @UploadedFile() logo?: Express.Multer.File,
  ) {
    if (logo) dto.logo_url = `/public/assets/logos/${logo.filename}`;

    // if (typeof dto.specialtyIds === "string") {
    //   try {
    //     dto.specialtyIds = JSON.parse(dto.specialtyIds);
    //     console.log("Parsed specialtyIds:", dto.specialtyIds);
    //   } catch {
    //     dto.specialtyIds = [];
    //   }
    // }

    return this.clinicService.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.clinicService.remove(id);
  }
}
