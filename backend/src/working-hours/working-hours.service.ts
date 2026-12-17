import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateWHEmployeeDto } from "./dto/create-working-hour-employee.dto.js";
import { UpdateWHEmployeeDto } from "./dto/update-working-hour-employee.dto.js";
import { CreateWHClinicDto } from "./dto/create-working-hour-clinic.dto.js";
import { UpdateWHClinicDto } from "./dto/update-working-hour-clinic.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { WorkingHourClinic } from "./entities/working-hour-clinic.entity.js";
import { Repository } from "typeorm";
import { WorkingHourEmployee } from "./entities/working-hour-employee.entity.js";
import { ClinicService } from "../clinic/clinic.service.js";
import { Clinic } from "../clinic/entities/clinic.entity.js";
import { UsersService } from "../users/users.service.js";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../common/enums/role.enum.js";

@Injectable()
export class WorkingHoursService {
  constructor(
    @InjectRepository(WorkingHourClinic)
    private repositoryWHClinic: Repository<WorkingHourClinic>,
    @InjectRepository(WorkingHourEmployee)
    private repositoryWHEmployee: Repository<WorkingHourEmployee>,
    private clinicService: ClinicService,
    private usersService: UsersService,
  ) {}

  async createWorkingHourEmployee(dto: CreateWHEmployeeDto) {
    const { clinic_id, user_id } = dto;

    await this.clinicService.findOne(clinic_id);
    const user: User | null = await this.usersService.findById(user_id);
    if (!user)
      throw new NotFoundException(`a user with id ${user_id} not found!`);
    if (![UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE].includes(user.role)) {
      throw new BadRequestException(
        "Working hours can only be set for doctors or reception employees",
      );
    }

    if (dto.is_working) {
      if (dto.start_time >= dto.end_time) {
        throw new BadRequestException("start_time must be before end_time");
      }

      const clinicWH = await this.repositoryWHClinic.findOne({
        where: { clinic_id, day_of_week: dto.day_of_week },
      });

      if (!clinicWH) {
        throw new BadRequestException(
          `Working hours for clinic on ${dto.day_of_week} are not set. Please set the clinic's working hours first.`,
        );
      }

      if (!clinicWH.is_working) {
        throw new BadRequestException(
          `The clinic is closed on ${dto.day_of_week}.`,
        );
      }

      if (
        dto.start_time < clinicWH.start_time ||
        dto.end_time > clinicWH.end_time
      ) {
        throw new BadRequestException(
          `Employee working hours must be within the clinic's working hours on ${dto.day_of_week}. Clinic hours: ${clinicWH.start_time} - ${clinicWH.end_time}`,
        );
      }
    }

    const whEmplyee = this.repositoryWHEmployee.create(dto);
    await this.repositoryWHEmployee.save(whEmplyee);

    return {
      success: true,
      data: whEmplyee,
      timestamp: new Date().toISOString(),
    };
  }

  async findAllWorkingHourEmployee() {
    const whEmplyees: WorkingHourEmployee[] =
      await this.repositoryWHEmployee.find();

    return {
      success: true,
      data: whEmplyees,
      timestamp: new Date().toISOString(),
    };
  }

  async findAllWorkingHourByEmployee(id: string) {
    const user: User | null = await this.usersService.findById(id);

    if (!user)
      throw new NotFoundException(`user with this id ${id} not found!`);

    const whEmplyee: WorkingHourEmployee[] =
      await this.repositoryWHEmployee.find({
        where: { user_id: user.id },
        order: { day_of_week: "ASC" },
        relations: {
          //   clinic: true,
          //   employee: true,
        },
      });

    return {
      success: true,
      data: whEmplyee,
      timestamp: new Date().toISOString(),
    };
  }

  async findOneWorkingHourEmployee(id: string) {
    const whEmplyee: WorkingHourEmployee | null =
      await this.repositoryWHEmployee.findOne({
        where: { id },
        relations: {
          clinic: true,
          employee: true,
        },
      });

    if (!whEmplyee) {
      throw new NotFoundException(`a Working Hours with id ${id} not found!`);
    }

    return {
      success: true,
      data: whEmplyee,
      timestamp: new Date().toISOString(),
    };
  }

  async updateWorkingHourEmployee(
    id: string,
    dto: UpdateWHEmployeeDto,
  ) {
    const whEmplyee: WorkingHourEmployee = (
      await this.findOneWorkingHourEmployee(id)
    ).data;

    if (
      dto?.clinic_id &&
      dto?.clinic_id !== whEmplyee.clinic_id
    ) {
      await this.clinicService.findOne(dto.clinic_id);
    }

    if (
      dto?.user_id &&
      dto?.user_id !== whEmplyee.user_id
    ) {
      const user: User | null = await this.usersService.findById(
        dto.user_id,
      );
      if (!user)
        throw new NotFoundException(
          `a user with id ${dto.user_id} not found!`,
        );
      if (![UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE].includes(user.role)) {
        throw new BadRequestException(
          "Working hours can only be set for doctors or reception employees",
        );
      }
    }

    const merged = { ...whEmplyee, ...dto };
    if (merged.is_working) {
      if (merged.start_time >= merged.end_time) {
        throw new BadRequestException("start_time must be before end_time");
      }

      const clinicWH = await this.repositoryWHClinic.findOne({
        where: { clinic_id: merged.clinic_id, day_of_week: merged.day_of_week },
      });

      if (!clinicWH) {
        throw new BadRequestException(
          `Working hours for clinic on ${merged.day_of_week} are not set. Please set the clinic's working hours first.`,
        );
      }

      if (!clinicWH.is_working) {
        throw new BadRequestException(
          `The clinic is closed on ${merged.day_of_week}.`,
        );
      }

      if (
        merged.start_time < clinicWH.start_time ||
        merged.end_time > clinicWH.end_time
      ) {
        throw new BadRequestException(
          `Employee working hours must be within the clinic's working hours on ${merged.day_of_week}. Clinic hours: ${clinicWH.start_time} - ${clinicWH.end_time}`,
        );
      }
    }

    Object.assign(whEmplyee, dto);
    await this.repositoryWHEmployee.save(whEmplyee);

    return {
      success: true,
      data: whEmplyee,
      timestamp: new Date().toISOString(),
    };
  }

  async removeWorkingHourEmployee(id: string) {
    await this.findOneWorkingHourEmployee(id);
    await this.repositoryWHEmployee.delete(id);

    return {
      success: true,
      timestamp: new Date().toISOString(),
    };
  }

  private async assertEmployeesFitClinicDay(clinicDay: {
    clinic_id: string;
    day_of_week: string;
    is_working: boolean;
    start_time: string;
    end_time: string;
  }) {
    const employeeHours: WorkingHourEmployee[] =
      await this.repositoryWHEmployee.find({
        where: {
          clinic_id: clinicDay.clinic_id,
          day_of_week: clinicDay.day_of_week,
          is_working: true,
        },
      });

    for (const wh of employeeHours) {
      const clinicIsClosed = !clinicDay.is_working;
      const startsTooEarly = wh.start_time < clinicDay.start_time;
      const endsTooLate = wh.end_time > clinicDay.end_time;

      if (clinicIsClosed || startsTooEarly || endsTooLate) {
        throw new BadRequestException(
          `Some employees work outside the clinic hours on ${clinicDay.day_of_week}. Change their working hours first.`,
        );
      }
    }
  }

  async createWorkingHourClinic(dto: CreateWHClinicDto) {
    const { clinic_id } = dto;

    await this.clinicService.findOne(clinic_id);

    if (dto.is_working && dto.start_time >= dto.end_time) {
      throw new BadRequestException("start_time must be before end_time");
    }
    await this.assertEmployeesFitClinicDay(dto);

    const whClinic = this.repositoryWHClinic.create(dto);
    await this.repositoryWHClinic.save(whClinic);

    return {
      success: true,
      data: whClinic,
      timestamp: new Date().toISOString(),
    };
  }

  async findAllWorkingHourClinic() {
    const whClinic: WorkingHourClinic[] = await this.repositoryWHClinic.find();

    return {
      success: true,
      data: whClinic,
      timestamp: new Date().toISOString(),
    };
  }

  async findOneWorkingHourClinic(id: string) {
    const whClinic: WorkingHourClinic | null =
      await this.repositoryWHClinic.findOne({
        where: { id },
        relations: {
          clinic: true,
        },
      });

    if (!whClinic) {
      throw new NotFoundException(`a Working Hours with id ${id} not found!`);
    }

    return {
      success: true,
      data: whClinic,
      timestamp: new Date().toISOString(),
    };
  }

  async findOneWorkingHourByClinic(id: string) {
    await this.clinicService.findOne(id);

    const whClinic: WorkingHourClinic[] = await this.repositoryWHClinic.find({
      where: { clinic_id: id },
      order: { day_of_week: "ASC" },
    });

    return {
      success: true,
      data: whClinic,
      timestamp: new Date().toISOString(),
    };
  }

  async updateWorkingHourClinic(id: string, dto: UpdateWHClinicDto) {
    const whClinic = (await this.findOneWorkingHourClinic(id)).data;

    if (
      dto?.clinic_id &&
      dto?.clinic_id !== whClinic.clinic_id
    ) {
      await this.clinicService.findOne(dto.clinic_id);
    }

    const merged = { ...whClinic, ...dto };

    if (merged.is_working && merged.start_time >= merged.end_time) {
      throw new BadRequestException("start_time must be before end_time");
    }

    const movedToAnotherDay =
      merged.clinic_id !== whClinic.clinic_id ||
      merged.day_of_week !== whClinic.day_of_week;
    if (movedToAnotherDay) {
      await this.assertEmployeesFitClinicDay({ ...whClinic, is_working: false });
    }

    await this.assertEmployeesFitClinicDay(merged);

    Object.assign(whClinic, dto);
    await this.repositoryWHClinic.save(whClinic);

    return {
      success: true,
      data: whClinic,
      timestamp: new Date().toISOString(),
    };
  }

  async removeWorkingHourClinic(id: string) {
    const whClinic = (await this.findOneWorkingHourClinic(id)).data;

    await this.assertEmployeesFitClinicDay({ ...whClinic, is_working: false });

    await this.repositoryWHClinic.delete(id);

    return {
      success: true,
      timestamp: new Date().toISOString(),
    };
  }
  
  async findAllEmployeeByClinic(id: string) {
    const clinic: Clinic | null = (await this.clinicService.findOne(id)).data;

    if (!clinic) {
      throw new NotFoundException(`Clinic ${id} not found`);
    }

    const whEmployees: WorkingHourEmployee[] =
      await this.repositoryWHEmployee.find({
        where: { clinic_id: clinic.id },
        order: { day_of_week: "ASC" },
        relations: { employee: true },
      });

    const grouped = new Map<
      string,
      {
        user_id: User["id"];
        email: User["email"];
        role: User["role"];
        workingHours: Omit<WorkingHourEmployee, "employee" | "clinic">[];
      }
    >();

    whEmployees.forEach((wh) => {
      const { employee, clinic: _clinic, ...hours } = wh;

      const entry = grouped.get(wh.user_id);
      if (entry) {
        entry.workingHours.push(hours);
      } else {
        grouped.set(wh.user_id, {
          user_id: employee.id,
          email: employee.email,
          role: employee.role,
          workingHours: [hours],
        });
      }
    });

    return {
      success: true,
      data: Array.from(grouped.values()),
      timestamp: new Date().toISOString(),
    };
  }
}
