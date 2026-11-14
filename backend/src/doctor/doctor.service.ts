import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateDoctorDto } from "./dto/create-doctor.dto.js";
import { UpdateDoctorDto } from "./dto/update-doctor.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Doctor } from "./entities/doctor.entity.js";
import { Repository } from "typeorm";
import { ClinicService } from "../clinic/clinic.service.js";
import { Clinic } from "../clinic/entities/clinic.entity.js";
import { SearchPagination } from "../clinic-search/dto/search.dto.js";
import { timestamp } from "rxjs";
import { UsersService } from "../users/users.service.js";
import { RegisterDoctorDto } from "./dto/register-doctor.dto.js";
import { UserRole } from "@/common/enums/role.enum.js";
import * as argon2 from "argon2";

@Injectable()
export class DoctorService {
  constructor(
    @InjectRepository(Doctor)
    private DoctorRepository: Repository<Doctor>,
    private usersService: UsersService,
    private clinicService: ClinicService,
  ) {}

  // * ############################################################
  async create(createDoctorDto: CreateDoctorDto) {
    const { clinic_id, cin, user_id } = createDoctorDto;

    await this.clinicService.findOne(clinic_id);
    await this.usersService.findById(user_id);

    // const specialty: Clinic | null = (await this.specialtyService.findOne(createDoctorDto.specialty_id)).data;
    // if (!specialty) {
    //     throw new NotFoundException(`a specialty with id ${createDoctorDto.specialty_id} not found!`);
    // }

    const samCIN: Doctor | null = await this.DoctorRepository.findOne({
      where: [{ cin: cin }],
    });
    if (samCIN) {
      throw new ConflictException(
        `a Docotr with this cin ${createDoctorDto.cin} already exist!`,
      );
    }

    const doctor: Doctor = this.DoctorRepository.create(createDoctorDto);
    await this.DoctorRepository.save(doctor);

    return {
      success: true,
      data: doctor,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async register(dto: RegisterDoctorDto) {
    const { first_name, last_name, email, password, clinic_id } = dto;

    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser) {
      throw new ConflictException("A user with this email already exists");
    }

    await this.clinicService.findOne(clinic_id);

    const hashedPassword = await argon2.hash(password);

    const user = await this.usersService.create({
      email,
      password: hashedPassword,
      role: UserRole.DOCTOR,
    });

    const doctor: Doctor = this.DoctorRepository.create({
      user_id: user.id,
      clinic_id,
      first_name,
      last_name,
    });
    await this.DoctorRepository.save(doctor);

    return {
      success: true,
      timestamp: new Date().toISOString(),
      data: { doctor, user },
    };
  }

  // * ############################################################
  async findAll() {
    const doctors: Doctor[] = await this.DoctorRepository.find();
    return {
      success: true,
      data: doctors,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async findOne(id: string) {
    const doctors: Doctor | null = await this.DoctorRepository.findOne({
      where: { id },
      relations: {
        clinic: true,
        specialty: true,
        user: true,
      },
    });

    if (!doctors) {
      throw new NotFoundException(`a doctor with this id ${id} not found`);
    }

    return {
      success: true,
      data: doctors,
      timestamp: new Date().toISOString(),
    };
  }

  async findOneByUSerId(id: string) {
    const doctors: Doctor | null = await this.DoctorRepository.findOne({
      where: { user_id: id },
      relations: {
        clinic: true,
        specialty: true,
        user: true,
      },
    });

    if (!doctors) {
      throw new NotFoundException(`a doctor with this id ${id} not found`);
    }

    return {
      success: true,
      data: doctors,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async update(id: string, updateDoctorDto: UpdateDoctorDto) {
    const doctor: Doctor = (await this.findOne(id)).data;

    if (
      updateDoctorDto?.clinic_id !== undefined &&
      updateDoctorDto?.clinic_id !== null &&
      updateDoctorDto?.clinic_id !== doctor.clinic_id
    ) {
      await this.clinicService.findOne(updateDoctorDto.clinic_id);
    }

    if (updateDoctorDto?.specialty_id !== undefined) {
      // const specialty: Clinic | null = (await this.specialtyService.findOne(updateDoctorDto.specialty_id)).data;
      // if (!specialty) {
      //     throw new NotFoundException(`a specialty with id ${updateDoctorDto.specialty_id} not found!`);
      // }
    }

    if (
      updateDoctorDto?.cin !== undefined &&
      updateDoctorDto?.cin !== null &&
      updateDoctorDto?.cin !== doctor.cin
    ) {
      const sameCIN: Doctor | null = await this.DoctorRepository.findOne({
        where: { cin: updateDoctorDto.cin },
      });

      if (sameCIN) {
        throw new ConflictException(
          `a Docotr with this cin ${updateDoctorDto.cin} already exist!`,
        );
      }
    }

    Object.assign(doctor, updateDoctorDto);
    await this.DoctorRepository.save(doctor);

    return {
      success: true,
      data: doctor,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async remove(id: string) {
    const doctor: Doctor = (await this.findOne(id)).data;

    await this.DoctorRepository.delete(id);
    await this.usersService.deleteUserById(doctor.user_id);
    return { success: true, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async getDoctorClinic(id: string) {
    await this.clinicService.findOne(id);

    const doctors: Doctor[] = await this.DoctorRepository.find({
      where: { clinic_id: id },
      relations: {
        specialty: true,
        user: true,
      },
    });
    return {
      success: true,
      data: doctors,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async getOnDutyDoctors() {
    console.log("enter");
    const currentDate = new Date();

    const doctors: Doctor[] = await this.DoctorRepository.createQueryBuilder(
      "doctor",
    )
      .innerJoinAndSelect("doctor.clinic", "clinic")
      .innerJoinAndSelect("clinic.working_hours", "working_hours")
      .where("working_hour_employee.is_working = :isWorking", {
        isWorking: true,
      })
      .getMany();

    return {
      success: true,
      data: doctors,
      timestamp: new Date().toISOString(),
    };
  }

  // ! this my function for pagination

  //   async searchDoctors(dto: SearchPagination) {
  //     const page = Math.max(Number(dto.page) || 1, 1);
  //     const limit = Math.max(Number(dto.limit) || 10, 1);
  //     const { name, speciality, city } = dto;

  //     const query = this.DoctorRepository
  //       .createQueryBuilder("doctor")
  //       .leftJoinAndSelect("doctor.clinic", "clinic")
  //       .leftJoinAndSelect("clinic.city", "city")
  //       .leftJoinAndSelect("doctor.specialty", "specialty")
  //       .leftJoinAndSelect("doctor.user", "user");

  //     if (name) {
  //       query.andWhere(
  //         "(doctor.first_name ILIKE :name OR doctor.last_name ILIKE :name)",
  //         { name: `%${name}%` },
  //       );
  //     }

  //     if (speciality) {
  //       query.andWhere("specialty.name ILIKE :speciality", {
  //         speciality: `%${speciality}%`,
  //       });
  //     }

  //     if (city) {
  //       query.andWhere("city.name ILIKE :cityName", {
  //         cityName: `%${city.trim()}%`,
  //       });
  //     }

  //     const [doctors, total] = await query
  //       .skip((page - 1) * limit)
  //       .take(limit)
  //       .getManyAndCount();

  //     return {
  //       success: true,
  //       data: doctors,
  //       pagination: {
  //         total,
  //         page,
  //         limit,
  //         totalPages: Math.ceil(total / limit),
  //       },
  //       timestamp: new Date().toISOString(),
  //     };
  //   }
  // }

  async searchDoctors(dto: SearchPagination) {
    console.log("enter");
    const { page = 1, limit = 10, name, speciality, city } = dto;

    const query = this.DoctorRepository.createQueryBuilder("doctor")
      .innerJoinAndSelect("doctor.clinic", "clinic")
      .innerJoinAndSelect("clinic.city", "city")
      .innerJoinAndSelect("doctor.specialty", "specialty");

    if (name) {
      query.andWhere("doctor.first_name ILIKE :name", {
        name: `%${name}`,
      });
    }

    if (speciality) {
      query.andWhere("specialty.name ILIKE :speciality", {
        speciality: `%${speciality}%`,
      });
    }

    if (city) {
      query.andWhere("city.name ILIKE :city", { city });
    }

    const [doctor, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return {
      success: true,
      data: doctor,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      timestamp: new Date().toISOString(),
    };
  }

  async findDocProfile(id: string) {
    const doctors: Doctor | null = await this.DoctorRepository.findOne({
      where: { id },
      relations: {
        clinic: true,
        specialty: true,
        user: true,
      },
    });

    if (!doctors) {
      throw new NotFoundException(`a doctor with this id ${id} not found`);
    }

    return {
      success: true,
      data: doctors,
      timestamp: new Date().toISOString(),
    };
  }
}
