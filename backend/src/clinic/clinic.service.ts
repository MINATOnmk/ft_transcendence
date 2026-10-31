import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateClinicDto } from "./dto/clinic-dto/create-clinic.dto.js";
import { UpdateClinicDto } from "./dto/clinic-dto/update-clinic.dto.js";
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
    const { clinic_Admin_id, } = createClinicDto;
    await this.ClinicAdminService.findOne(createClinicDto.clinic_Admin_id);

    const clinic = await this.clinicRepository.save(
      this.clinicRepository.create(createClinicDto),
    );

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
    const clinic: Clinic | null = await this.clinicRepository.findOne({
      where: { id },
      relations: {
        created_by: true,
        city: true,
        specialties: true
      },
    });
    if (!clinic) {
      throw new NotFoundException(`a clinic with id ${id} not found`);
    }
    return { success: true, data: clinic, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async update(id: string, updateClinicDto: UpdateClinicDto) {
    const clinic: Clinic = (await this.findOne(id)).data;

    if (
      updateClinicDto?.clinic_Admin_id !== undefined &&
      updateClinicDto?.clinic_Admin_id !== null &&
      updateClinicDto?.clinic_Admin_id !== clinic.clinic_Admin_id
    ) {
      const exist = await this.clinicRepository.findOneBy({
        clinic_Admin_id: updateClinicDto?.clinic_Admin_id,
      });
      if (exist) {
        throw new ConflictException(
          `a clinic wit admin ${updateClinicDto?.clinic_Admin_id} already exist in another clinic.`,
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
