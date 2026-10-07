import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateClinicDto } from "./dto/create-clinic.dto.js";
import { UpdateClinicDto } from "./dto/update-clinic.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Clinic } from "./entities/clinic.entity.js";
import { Repository } from "typeorm";
import { ClinicAdminService } from "../clinic-admin/clinic-admin.service.js";

@Injectable()
export class ClinicService {
  constructor(
    @InjectRepository(Clinic)
    private clinicRepository: Repository<Clinic>,
    private ClinicAdminService: ClinicAdminService,
  ) {}

  // * ############################################################
  async create(createClinicDto: CreateClinicDto) {
    const admin = this.ClinicAdminService.findOne(
      createClinicDto.Clinic_Admin_id,
    );
    if (!admin) {
      throw new NotFoundException(
        `admin with id: ${createClinicDto.Clinic_Admin_id} not found!`,
      );
    }
    const clinic = this.clinicRepository.create(createClinicDto);
    await this.clinicRepository.save(clinic);
    return { success: true, data: clinic, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async findAll() {
    const clinics: Clinic[] = await this.clinicRepository.find();
    return {
      success: true,
      data: clinics,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async findOne(id: string) {
    const clinic = await this.clinicRepository.findOne({
      where: { id },
      relations: {
        created_by: true,
      },
    });
    if (!clinic) {
      throw new NotFoundException(`a clinic with id ${id} not found`);
    }
    return { success: true, data: clinic, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async update(id: string, updateClinicDto: UpdateClinicDto) {
    const clinic: Clinic | null = (await this.findOne(id)).data;
    if (!clinic) {
      throw new NotFoundException(`a clinic with id ${id} not found`);
    }

    if (updateClinicDto?.Clinic_Admin_id !== undefined) {
      const sameData = await this.clinicRepository.findOneBy({
        Clinic_Admin_id: updateClinicDto?.Clinic_Admin_id,
      });
      if (sameData) {
        throw new ConflictException(
          `a clinic wit admin ${updateClinicDto?.Clinic_Admin_id} already exist in another clinic.`,
        );
      }
    }

    Object.assign(clinic, updateClinicDto);
    await this.clinicRepository.save(clinic);
    return { success: true, data: clinic, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async remove(id: string) {
    const res = await this.clinicRepository.delete({ id });
    if (res.affected === 0) {
      throw new NotFoundException(`a clinic with id ${id} not found`);
    }
    return { success: true, timestamp: new Date().toISOString() };
  }
}
