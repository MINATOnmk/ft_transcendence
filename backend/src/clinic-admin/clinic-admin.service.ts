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
import { UsersService } from "../users/users.service.js";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../common/enums/role.enum.js";

@Injectable()
export class ClinicAdminService {
  constructor(
    @InjectRepository(ClinicAdmin)
    private clinicAdminRepository: Repository<ClinicAdmin>,
    private usersService: UsersService,
  ) {}

  //   * ##############################
  async create(createClinicAdminDto: CreateClinicAdminDto) {
    const { cin, user_id } = createClinicAdminDto;

    const user: User | null = await this.usersService.findById(user_id);
    if (!user) throw new NotFoundException("User not found");
    if (user.role !== UserRole.CLINIC_ADMIN)
      throw new ConflictException("User is not a clinic admin!");

    const existing = await this.clinicAdminRepository.findOneBy([
      { cin: cin },
      { user_id: user_id },
    ]);
    if (existing) {
      const field = existing.cin === cin ? "cin" : "user";
      throw new ConflictException(
        `A clinic admin with this ${field} already exists`,
      );
    }

    const admin: ClinicAdmin =
      this.clinicAdminRepository.create(createClinicAdminDto);
    await this.clinicAdminRepository.save(admin);
    return { success: true, timestamp: new Date().toISOString(), data: admin };
  }

  //   * ##############################
  async findAll() {
    const admins: ClinicAdmin[] = await this.clinicAdminRepository.find();
    return { success: true, timestamp: new Date().toISOString(), data: admins };
  }

  //   * ##############################
  async findOne(id: string) {
    const admin: ClinicAdmin | null = await this.clinicAdminRepository.findOne({
      where: { id },
      relations: {
        clinic: true,
        user: true,
      },
    });
    if (!admin) {
      throw new NotFoundException(`a admin with id ${id} not found`);
    }
    return { success: true, timestamp: new Date().toISOString(), data: admin };
  }

  //   * ##############################
  async findOneByUserId(id: string) {
    const admin: ClinicAdmin | null = await this.clinicAdminRepository.findOne({
      where: { user_id: id },
      relations: {
        clinic: true,
        user: true,
      },
    });
    if (!admin) {
      throw new NotFoundException(`a admin with id ${id} not found`);
    }
    return { success: true, timestamp: new Date().toISOString(), data: admin };
  }

  //   * ##############################
  async update(id: string, updateClinicAdminDto: UpdateClinicAdminDto) {
    const admin = await this.clinicAdminRepository.findOneBy({ id });
    if (!admin) {
      throw new NotFoundException(`a admin with id ${id} not found`);
    }

    if (
      updateClinicAdminDto?.user_id !== undefined &&
      updateClinicAdminDto?.user_id !== null &&
      updateClinicAdminDto?.user_id !== admin.user_id
    ) {
      const user_id = updateClinicAdminDto.user_id;

      const user: User | null = await this.usersService.findById(user_id);
      if (!user) throw new NotFoundException("User not found");
      if (user.role !== UserRole.CLINIC_ADMIN)
        throw new ConflictException("User is not a clinic admin!");
    }

    if (updateClinicAdminDto?.cin !== undefined) {
      const sameData = await this.clinicAdminRepository.findOneBy([
        { cin: updateClinicAdminDto?.cin },
      ]);

      if (sameData) {
        throw new ConflictException("Admin cin already exists");
      }
    }

    Object.assign(admin, updateClinicAdminDto);
    await this.clinicAdminRepository.save(admin);
    return { success: true, timestamp: new Date().toISOString(), data: admin };
  }

  //   * ##############################
  async remove(id: string) {
    const admins: ClinicAdmin = (await this.findOne(id)).data;

    await this.clinicAdminRepository.delete(id);
    await this.usersService.deleteUserById(admins.user_id);

    return { success: true, timestamp: new Date().toISOString() };
  }
}
