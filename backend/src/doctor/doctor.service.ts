import moment from "moment-timezone";
import {
  BadRequestException,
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
import { UpdateRegisterDoctorDto } from "./dto/update-register-doctor.dto.js";
import { SpecialtiesService } from "@/specialties/specialties.service.js";
import { ClinicAccessService } from "@/common/access/clinic-access.service.js";

enum weekDays {
  MONDAY = "Monday",
  TUESDAY = "Tuesday",
  WEDNESDAY = "Wednesday",
  THURSDAY = "Thursday",
  FRIDAY = "Friday",
  SATURDAY = "Saturday",
  SUNDAY = "Sunday",
}

@Injectable()
export class DoctorService {
  constructor(
    @InjectRepository(Doctor)
    private DoctorRepository: Repository<Doctor>,
    private usersService: UsersService,
    private clinicService: ClinicService,
    private specialtiesService: SpecialtiesService,
    private access: ClinicAccessService,
  ) {}

  // * ############################################################
  async create(createDoctorDto: CreateDoctorDto) {
    const { clinic_id, user_id } = createDoctorDto;

    await this.clinicService.findOne(clinic_id);
    await this.usersService.findById(user_id);

    // const specialty: Clinic | null = (await this.specialtyService.findOne(createDoctorDto.specialty_id)).data;
    // if (!specialty) {
    //     throw new NotFoundException(`a specialty with id ${createDoctorDto.specialty_id} not found!`);
    // }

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
    delete user.password;

    return {
      success: true,
      timestamp: new Date().toISOString(),
      data: { doctor, user },
    };
  }

  // * ############################################################
  async UpdateRegister(user_id: string, dto: UpdateRegisterDoctorDto) {
    let { first_name, last_name, email } = dto;

    const doctor: Doctor | null = await this.DoctorRepository.findOne({
      where: { user_id: user_id },
      relations: {
        user: true,
      },
    });
    if (!doctor || doctor.user.role !== UserRole.DOCTOR) {
      throw new NotFoundException(`Doctor with user ID ${user_id} not found`);
    }

    if (email) {
      const existingUser = await this.usersService.findByEmail(email);
      if (existingUser && existingUser.id !== user_id) {
        throw new ConflictException("A user with this email already exists");
      }
    }

    if (!first_name) first_name = doctor.first_name;
    if (!last_name) last_name = doctor.last_name;
    if (!email) email = doctor.user.email;

    Object.assign(doctor, { first_name, last_name });
    await this.DoctorRepository.save(doctor);
    await this.usersService.updateEmail(user_id, email);
    doctor.user.email = email;

    return {
      success: true,
      data: { doctor },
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
    let { email, user_id, clinic_id, ...dto } = updateDoctorDto;
    const doctor: Doctor = (await this.findOne(id)).data;
    this.access.assertAccountRole(doctor.user, UserRole.DOCTOR);

    if (dto.specialty_id && dto.specialty_id !== doctor.specialty_id) {
        await this.specialtiesService.findOne(dto.specialty_id);
        delete (doctor as Partial<Doctor>).specialty;
    }

    if (email && email !== doctor.user.email) {
      const existingUser = await this.usersService.findByEmail(email);
      if (existingUser && existingUser.id !== doctor.user_id) {
        throw new ConflictException("A user with this email already exists");
      }
    }

    if (!email) email = doctor.user.email;
    Object.assign(doctor, dto);
    await this.DoctorRepository.save(doctor);
    await this.usersService.updateEmail(doctor.user_id, email);

    return {
      success: true,
      data: (await this.findOne(id)).data,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async remove(id: string) {
    const doctor: Doctor = (await this.findOne(id)).data;
    this.access.assertAccountRole(doctor.user, UserRole.DOCTOR);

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
  async getOnDutyDoctors(id: string) {
    const currentDay = moment
      .tz("Africa/Casablanca")
      .locale("en")
      .format("dddd");

    await this.clinicService.findOne(id);

    const doctors: Doctor[] = await this.DoctorRepository.createQueryBuilder(
      "doctor",
    )
      .innerJoinAndSelect("doctor.user", "users")
      .innerJoinAndSelect(
        "users.working_hours_employee",
        "working_hour_employee",
      )
      .where("doctor.clinic_id = :clinic_id", {
        clinic_id: id,
      })
      .andWhere("working_hour_employee.day_of_week = :day_of_week", {
        day_of_week: currentDay,
      })
      .andWhere("working_hour_employee.is_working = :is_working", {
        is_working: true,
      })
      .getMany();

    return {
      success: true,
      data: doctors,
      timestamp: new Date().toISOString(),
    };
  }

  //---------------------------------------------------------------

  // this function is used to search for doctors based on the provided search criteria (name, speciality, city) and returns a paginated list of matching doctors.

  async searchDoctors(dto: SearchPagination) {
    const {
      page = 1,
      limit = 10,
      name,
      speciality,
      city,
      sort = "name_asc",
    } = dto;

    const query = this.DoctorRepository.createQueryBuilder("doctor")
      .innerJoinAndSelect("doctor.clinic", "clinic")
      .innerJoinAndSelect("clinic.city", "city")
      .innerJoinAndSelect("doctor.specialty", "specialty");

    if (name)
      query.andWhere(
        "CONCAT(doctor.first_name, ' ', doctor.last_name) ILIKE :name",
        { name: `%${name.trim()}%` },
      );

    if (speciality)
      query.andWhere("specialty.name ILIKE :speciality", {
        speciality: `%${speciality.trim()}%`,
      });

    if (city)
      query.andWhere("city.name ILIKE :city", { city: `%${city.trim()}%` });

    // fixed ORDER BY per allowed value (the DTO only accepts these keys)
    const orderBy = {
      name_asc: ["doctor.last_name", "ASC"],
      name_desc: ["doctor.last_name", "DESC"],
      city: ["city.name", "ASC"],
      newest: ["doctor.created_at", "DESC"],
    } as const;
    const [column, direction] = orderBy[sort];

    const [doctors, total] = await query
      .orderBy(column, direction)
      .addOrderBy("doctor.id", "ASC") // stable order between pages
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    const data = doctors.map((doctor) => this.toPublicDoctor(doctor));

    return {
      success: true,
      data,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
      timestamp: new Date().toISOString(),
    };
  }

  // public profile page (patients): no account or internal fields
  async findDocProfile(id: string) {
    const doctor: Doctor | null = await this.DoctorRepository.findOne({
      where: { id },
      relations: { clinic: { city: true }, specialty: true },
    });

    if (!doctor) {
      throw new NotFoundException(`a doctor with this id ${id} not found`);
    }

    return {
      success: true,
      // the profile page shows the doctor's work phone
      data: { ...this.toPublicDoctor(doctor), phone: doctor.phone },
      timestamp: new Date().toISOString(),
    };
  }

  // what anyone may see about a doctor (search and public profile)
  private toPublicDoctor(doctor: Doctor) {
    const { specialty, clinic } = doctor;
    return {
      id: doctor.id,
      user_id: doctor.user_id, // the booking dialog loads working hours with it
      clinic_id: doctor.clinic_id,
      first_name: doctor.first_name,
      last_name: doctor.last_name,
      photo_url: doctor.photo_url,
      language: doctor.language,
      education: doctor.education,
      about: doctor.about,
      specialty: specialty ? { id: specialty.id, name: specialty.name } : null,
      clinic: clinic
        ? {
            id: clinic.id,
            name: clinic.name,
            address: clinic.address, // the profile page shows the clinic on a map
            city: clinic.city ? { id: clinic.city.id, name: clinic.city.name } : null,
          }
        : null,
    };
  }

  //------------------------------------------------------------

  async countDoctors(): Promise<number> {
    return this.DoctorRepository.count();
  }
}
