import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateClinicAdminDto } from "./dto/create-clinic-admin.dto.js";
import { UpdateClinicAdminDto } from "./dto/update-clinic-admin.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, In, Repository } from "typeorm";
import { ClinicAdmin } from "./entities/clinic-admin.entity.js";
import { UsersService } from "../users/users.service.js";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../common/enums/role.enum.js";
import { RegisterClinicAdminDto } from "./dto/register-clinic-admin.dto.js";
import * as argon2 from "argon2";
import { PaginationDto } from "../common/dtos/pagination.dto.js";
import { Clinic } from "../clinic/entities/clinic.entity.js";
import { Doctor } from "../doctor/entities/doctor.entity.js";
import { Reception } from "../reception/entities/reception.entity.js";

@Injectable()
export class ClinicAdminService {
  constructor(
    @InjectRepository(ClinicAdmin)
    private clinicAdminRepository: Repository<ClinicAdmin>,
    private usersService: UsersService,
  ) {}

  //   * ##############################
  async create(createClinicAdminDto: CreateClinicAdminDto) {
    const { user_id } = createClinicAdminDto;

    const user: User | null = await this.usersService.findById(user_id);
    if (!user) throw new NotFoundException("User not found");
    if (user.role !== UserRole.CLINIC_ADMIN)
      throw new ConflictException("User is not a clinic admin!");

    const existing = await this.clinicAdminRepository.findOneBy({ user_id });
    if (existing) {
      throw new ConflictException(
        "A clinic admin with this user already exists",
      );
    }

    const admin: ClinicAdmin =
      this.clinicAdminRepository.create(createClinicAdminDto);
    await this.clinicAdminRepository.save(admin);
    return { success: true, timestamp: new Date().toISOString(), data: admin };
  }

  //   * ##############################
  async register(dto: RegisterClinicAdminDto) {
    const { firstName, lastName, email, password } = dto;

    const existingUser: User | null =
      await this.usersService.findByEmail(email);
    if (existingUser) {
      throw new ConflictException("A user with this email already exists");
    }

    const hashedPassord = await argon2.hash(password);

    const user: User = await this.usersService.create({
      email,
      password: hashedPassord,
      role: UserRole.CLINIC_ADMIN,
    });

    const admin: ClinicAdmin = this.clinicAdminRepository.create({
      first_name : firstName,
      last_name : lastName,
      user_id: user.id,
    });

    await this.clinicAdminRepository.save(admin);
    delete user.password;
    return {
      success: true,
      timestamp: new Date().toISOString(),
      data: { admin, user },
    };
  }

  //   * ##############################
  async findAll() {
    const admins: ClinicAdmin[] = await this.clinicAdminRepository.find();
    return { success: true, timestamp: new Date().toISOString(), data: admins };
  }

  async findWhitPagination(dto : PaginationDto) {
    const skip : number = (dto.page - 1) * dto.limit;

    const search = dto.search?.trim();

    const [data, total] = await this.clinicAdminRepository.findAndCount({
      where : search ? [
          { first_name: ILike(`%${search}%`) },
          { last_name: ILike(`%${search}%`) },
      ] : {},
      skip,
      take: dto.limit,
      order: {
        created_at: dto.sortOrder ?? "DESC",
      },
    });


    return {
      data,
      meta : {
        totalItems: total,
        itemCount: data.length,
        itemsPerPage: dto.limit,
        totalPages: Math.ceil(total / dto.limit),
        currentPage: dto.page,
        hasNextPage: dto.page * dto.limit < total,
        hasPreviousPage: dto.page > 1,
      }
    }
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
    let { email, user_id, ...dto } = updateClinicAdminDto;
    const admin = await this.clinicAdminRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });
    if (!admin) {
      throw new NotFoundException(`a admin with id ${id} not found`);
    }

    if (email !== undefined && email !== null && email !== admin.user.email) {
      const sameData = await this.usersService.findByEmail(email);

      if (sameData) {
        throw new ConflictException("User email already exists");
      }
    }

    if (!email) email = admin.user.email;
    Object.assign(admin, dto);
    await this.clinicAdminRepository.save(admin);
    await this.usersService.updateEmail(admin.user_id, email);
    admin.user.email = email;
    return { success: true, timestamp: new Date().toISOString(), data: admin };
  }

  //   * ##############################
  async remove(id: string) {
    const admins: ClinicAdmin = (await this.findOne(id)).data;

    await this.clinicAdminRepository.manager.transaction(async (manager) => {
      const clinic = await manager.findOneBy(Clinic, { clinic_Admin_id: id });
      const userIds = [admins.user_id];

      if (clinic) {
        const doctors = await manager.find(Doctor, { where: { clinic_id: clinic.id } });
        const receptions = await manager.find(Reception, { where: { clinic_id: clinic.id } });
        userIds.push(...[...doctors, ...receptions].map((staff) => staff.user_id));
      }

      await manager.delete(User, { id: In(userIds) });
    });

    return { success: true, timestamp: new Date().toISOString() };
  }
}
