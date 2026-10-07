import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateClinicAdminDto } from "./dto/create-clinic-admin.dto.js";
import { UpdateClinicAdminDto } from "./dto/update-clinic-admin.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ClinicAdmin } from "./entities/clinic-admin.entity.js";

@Injectable()
export class ClinicAdminService {
  constructor(
    @InjectRepository(ClinicAdmin)
    private clinicAdminRepository: Repository<ClinicAdmin>,
  ) {}

  //   * ##############################
  async create(createClinicAdminDto: CreateClinicAdminDto) {
    const sameData = await this.clinicAdminRepository.findOneBy([
      { cin: createClinicAdminDto.cin },
      { user_id: createClinicAdminDto.user_id },
    ]);
    if (sameData) {
      throw new ConflictException("Admin email/cin already exists");
    }

    const admin: ClinicAdmin =
      this.clinicAdminRepository.create(createClinicAdminDto);
    await this.clinicAdminRepository.save(admin);
    return { success: true, timestamp: new Date().toISOString(), admin };
  }

  async findAll() {
    const admins: ClinicAdmin[] = await this.clinicAdminRepository.find();
    return { success: true, timestamp: new Date().toISOString(), admins };
  }

  //   * ##############################
  async findOne(id: string) {
    const admin: ClinicAdmin | null = await this.clinicAdminRepository.findOne({
      where: { id },
      relations: {
        clinics: true,
      },
    });
    if (!admin) {
      throw new NotFoundException(`a admin with id ${id} not found`);
    }
    return { success: true, timestamp: new Date().toISOString(), admin };
  }

  //   * ##############################
  async update(id: string, updateClinicAdminDto: UpdateClinicAdminDto) {
    const admin = await this.clinicAdminRepository.findOneBy({ id });
    if (!admin) {
      throw new NotFoundException(`a admin with id ${id} not found`);
    }

    if (updateClinicAdminDto?.cin !== undefined) {
      const sameData = await this.clinicAdminRepository.findOneBy([
        { cin: updateClinicAdminDto?.cin },
      ]);

      if (sameData) {
        throw new ConflictException("Admin cin already exists");
      }
    }

    if (updateClinicAdminDto?.user_id !== undefined) {
      const sameData = await this.clinicAdminRepository.findOneBy([
        { user_id: updateClinicAdminDto?.user_id },
      ]);

      if (sameData) {
        throw new ConflictException("Admin userId already exists");
      }
    }

    Object.assign(admin, updateClinicAdminDto);
    await this.clinicAdminRepository.save(admin);
    return { success: true, timestamp: new Date().toISOString(), admin };
  }

  //   * ##############################
  async remove(id: string) {
    const admins: ClinicAdmin | null =
      await this.clinicAdminRepository.findOneBy({ id });
    if (!admins) {
      throw new NotFoundException(`a user with id ${id} not found`);
    }

    const res = await this.clinicAdminRepository.delete(id);
    if (res.affected === 0) {
      throw new NotFoundException(`a user with id ${id} not found`);
    }
    return { success: true, timestamp: new Date().toISOString() };
  }
}
