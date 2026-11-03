import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateDoctorDto } from "./dto/create-doctor.dto.js";
import { UpdateDoctorDto } from "./dto/update-doctor.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Doctor } from "./entities/doctor.entity.js";
import { Brackets, Repository } from "typeorm";
import { ClinicService } from "../clinic/clinic.service.js";
import { SearchPagination } from "../clinic-search/dto/search.dto.js";
import { UsersService } from "../users/users.service.js";

@Injectable()
export class DoctorService {
  constructor(
    @InjectRepository(Doctor)
    private DoctorRepository: Repository<Doctor>,
    private clinicService: ClinicService,
    private usersService: UsersService,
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
        // Specialty: true,
        // user: true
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


  async searchDoctors(dto: SearchPagination) {
    const { page = 1, limit = 10 } = dto;
    const name = dto.name?.trim();
    const speciality = dto.speciality?.trim();
    const city = dto.city?.trim();

    const query = this.DoctorRepository
      .createQueryBuilder("doctor")
      .leftJoinAndSelect("doctor.clinic", "clinic")
      .leftJoinAndSelect("doctor.specialty", "specialty")
      .leftJoinAndSelect("clinic.city", "city");

    if (name) {
      query.andWhere(
        new Brackets((nameQuery) => {
          nameQuery
            .where("doctor.first_name ILIKE :name")
            .orWhere("doctor.last_name ILIKE :name")
            .orWhere(
              "CONCAT(doctor.first_name, ' ', doctor.last_name) ILIKE :name",
            );
        }),
        { name: `%${name}%` },
      );
    }

    if (speciality) {
      query.andWhere("specialty.name ILIKE :speciality", {
        speciality: `%${speciality}%`,
      });
    }

    if (city) {
      query.andWhere("city.name ILIKE :city", {
        city: `%${city}%`,
      });
    }

    const [doctors, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return {
      success: true,
      data: doctors,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      timestamp: new Date().toISOString(),
    };
  }
}
