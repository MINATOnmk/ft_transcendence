import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateReceptionDto } from "./dto/create-reception.dto.js";
import { UpdateReceptionDto } from "./dto/update-reception.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Reception } from "./entities/reception.entity.js";
import { Repository } from "typeorm";
import { ClinicService } from "../clinic/clinic.service.js";
// import { Clinic } from "../clinic/entities/clinic.entity.js";
import { UsersService } from "../users/users.service.js";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../common/enums/role.enum.js";
import { RegisterReceptionDto } from "./dto/register-reception.dto.js";
import * as argon2 from "argon2";
import { UpdateRegisterReceptionDto } from "./dto/update-register-reception.dto.js";

@Injectable()
export class ReceptionService {
  constructor(
    @InjectRepository(Reception)
    private receptionRepository: Repository<Reception>,
    private clinicService: ClinicService,
    private usersService: UsersService,
  ) {}

  // * ############################################################
  async create(createReceptionDto: CreateReceptionDto) {
    const { clinic_id, cin, user_id } = createReceptionDto;

    await this.clinicService.findOne(clinic_id);

    const user: User | null = await this.usersService.findById(user_id);
    if (!user || user.role !== UserRole.RECEPTION_EMPLOYEE) {
      throw new BadRequestException("User is not a reception employee");
    }

    const sameCIN: Reception | null = await this.receptionRepository.findOne({
      where: [{ cin: cin }],
    });
    if (sameCIN) {
      throw new ConflictException(
        `a reception with this cin ${createReceptionDto.cin} already exist!`,
      );
    }

    const reception: Reception =
      this.receptionRepository.create(createReceptionDto);
    await this.receptionRepository.save(reception);

    return {
      success: true,
      data: reception,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async register(dto: RegisterReceptionDto) {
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
      role: UserRole.RECEPTION_EMPLOYEE,
    });

    const reception: Reception = this.receptionRepository.create({
      user_id: user.id,
      clinic_id,
      first_name,
      last_name,
    });
    await this.receptionRepository.save(reception);

    return {
      success: true,
      timestamp: new Date().toISOString(),
      data: { reception, user },
    };
  }

  // * ############################################################
  async UpdateRegister(user_id: string, dto: UpdateRegisterReceptionDto) {
    let { first_name, last_name, email } = dto;
    if (!email) {
      throw new BadRequestException("Email is required");
    }

    const reception: Reception | null = await this.receptionRepository.findOne({
      where: { user_id: user_id },
      relations: {
        user: true,
      },
    });
    if (!reception || reception.user.role !== UserRole.RECEPTION_EMPLOYEE) {
      throw new NotFoundException(
        `Reception with user ID ${user_id} not found`,
      );
    }
    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser && existingUser.id !== user_id) {
      throw new ConflictException("A user with this email already exists");
    }

    if (!first_name) first_name = reception.first_name;
    if (!last_name) last_name = reception.last_name;
    if (!email) email = reception.user.email;

    Object.assign(reception, { first_name, last_name });
    await this.receptionRepository.save(reception);
    await this.usersService.updateEmail(user_id, email);
    reception.user.email = email;

    return {
      success: true,
      data: { reception },
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async findAll() {
    const reception: Reception[] = await this.receptionRepository.find();
    return {
      success: true,
      data: reception,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async findOne(id: string) {
    const receptions: Reception | null = await this.receptionRepository.findOne(
      {
        where: { id },
        relations: {
          clinic: true,
          // Specialty: true,
          user: true,
        },
      },
    );

    if (!receptions) {
      throw new NotFoundException(`a reception with this id ${id} not found`);
    }

    return {
      success: true,
      data: receptions,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async findOneByUSerId(id: string) {
    const receptions: Reception | null = await this.receptionRepository.findOne(
      {
        where: { user_id: id },
        relations: {
          clinic: true,
          user: true,
        },
      },
    );

    if (!receptions) {
      throw new NotFoundException(`a reception with this id ${id} not found`);
    }

    return {
      success: true,
      data: receptions,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async update(id: string, updateReceptionDto: UpdateReceptionDto) {
    let { email, clinic_id, user_id, ...dto } = updateReceptionDto;
    const reception: Reception = (await this.findOne(id)).data;

    if (
      dto?.cin !== undefined &&
      dto?.cin !== null &&
      dto?.cin !== reception.cin
    ) {
      const sameCIN: Reception | null = await this.receptionRepository.findOne({
        where: { cin: dto.cin },
      });
      if (sameCIN) {
        throw new ConflictException(
          `a reception with this cin ${dto.cin} already exist!`,
        );
      }
    }

    if (email && email !== reception.user.email) {
      const existingUser = await this.usersService.findByEmail(email);
      if (existingUser && existingUser.id !== reception.user_id) {
        throw new ConflictException("A user with this email already exists");
      }
    }

    if (!email) email = reception.user.email;
    Object.assign(reception, dto);
    await this.receptionRepository.save(reception);
    await this.usersService.updateEmail(reception.user_id, email);
    reception.user.email = email;

    return {
      success: true,
      data: reception,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async remove(id: string) {
    const reception: Reception = (await this.findOne(id)).data;

    await this.receptionRepository.delete(id);
    await this.usersService.deleteUserById(reception.user_id);

    return { success: true, timestamp: new Date().toISOString() };
  }

  async countReceptionists(): Promise<number> {
    return this.receptionRepository.count();
  }
  // * ############################################################
  async getReceptionClinic(id: string) {
    await this.clinicService.findOne(id);

    const reception: Reception[] = await this.receptionRepository.find({
      where: { clinic_id: id },
      relations: {
        user: true,
      },
    });

    return {
      success: true,
      data: reception,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async getOnDutyReception(id: string) {
    const currentDate = new Date();
    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const currentDay = daysOfWeek[currentDate.getDay()];
    //     console.log(`Current Day: ${currentDate.getDay()}`);
    //   console.log(`Current Day: ${daysOfWeek[currentDate.getDay()]}`);

    await this.clinicService.findOne(id);

    const doctors: Reception[] = await this.receptionRepository
      .createQueryBuilder("reception")
      .innerJoinAndSelect("reception.user", "users")
      .innerJoinAndSelect(
        "users.working_hours_employee",
        "working_hour_employee",
      )
      .where("reception.clinic_id = :clinic_id", {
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
}
