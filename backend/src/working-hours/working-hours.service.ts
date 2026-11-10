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

  async createWorkingHourEmployee(createWHDto: CreateWHEmployeeDto) {
    const { clinic_id, user_id } = createWHDto;

    await this.clinicService.findOne(clinic_id);
    const user: User | null = await this.usersService.findById(user_id);
    if (!user)
      throw new NotFoundException(`a user with id ${user_id} not found!`);
    if (![UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE].includes(user.role)) {
      throw new BadRequestException(
        "Working hours can only be set for doctors or reception employees",
      );
    }

    const whEmplyee = this.repositoryWHEmployee.create(createWHDto);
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
    updateWHDto: UpdateWHEmployeeDto,
  ) {
    const whEmplyee: WorkingHourEmployee = (
      await this.findOneWorkingHourEmployee(id)
    ).data;

    if (
      updateWHDto?.clinic_id !== undefined &&
      updateWHDto?.clinic_id &&
      updateWHDto?.clinic_id !== whEmplyee.clinic_id
    ) {
      await this.clinicService.findOne(updateWHDto.clinic_id);
    }

    if (
      updateWHDto?.user_id !== undefined &&
      updateWHDto?.user_id &&
      updateWHDto?.user_id !== whEmplyee.user_id
    ) {
      const user: User | null = await this.usersService.findById(
        updateWHDto.user_id,
      );
      if (!user)
        throw new NotFoundException(
          `a user with id ${updateWHDto.user_id} not found!`,
        );
      if (![UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE].includes(user.role)) {
        throw new BadRequestException(
          "Working hours can only be set for doctors or reception employees",
        );
      }
    }

    Object.assign(whEmplyee, updateWHDto);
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

  async createWorkingHourClinic(createWHDto: CreateWHClinicDto) {
    const { clinic_id } = createWHDto;

    await this.clinicService.findOne(clinic_id);

    const whClinic = this.repositoryWHClinic.create(createWHDto);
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

  async updateWorkingHourClinic(id: string, updateWHDto: UpdateWHClinicDto) {
    const whClinic = (await this.findOneWorkingHourClinic(id)).data;

    if (
      updateWHDto?.clinic_id !== undefined &&
      updateWHDto?.clinic_id !== null &&
      updateWHDto?.clinic_id !== whClinic.clinic_id
    ) {
      await this.clinicService.findOne(updateWHDto.clinic_id);
    }

    Object.assign(whClinic, updateWHDto);
    await this.repositoryWHClinic.save(whClinic);

    return {
      success: true,
      data: whClinic,
      timestamp: new Date().toISOString(),
    };
  }

  async removeWorkingHourClinic(id: string) {
    await this.findOneWorkingHourClinic(id);
    await this.repositoryWHClinic.delete(id);

    return {
      success: true,
      timestamp: new Date().toISOString(),
    };
  }

  async findAllEmployeeByClinic(id: string) {
    const clinic: Clinic | null = (await this.clinicService.findOne(id)).data;

    const whEmployees: WorkingHourEmployee[] =
      await this.repositoryWHEmployee.find({
        where: { clinic_id: clinic.id },
        order: { day_of_week: "ASC" },
        relations: { employee: true },
      });

    const grouped = new Map<
      string,
      {
        user: User & {
          WorkingHours: {
            id: string;
            clinic_id: string;
            clinic: Clinic;
            user_id: string;
            day_of_week: string;
            start_time: `${string}:${string}`;
            end_time: `${string}:${string}`;
            is_working: boolean;
            created_at: Date;
            updated_at: Date;
          }[];
        };
      }
    >();

    whEmployees.forEach((wh) => {
      const { employee, ...hours } = wh;

      const entry = grouped.get(wh.user_id);
      if (entry) {
        entry.user.WorkingHours.push(hours);
      } else {
        grouped.set(wh.user_id, {
          user: { ...employee, WorkingHours: [hours] },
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
