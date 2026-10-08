import { Injectable, NotFoundException } from "@nestjs/common";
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

@Injectable()
export class WorkingHoursService {
  constructor(
    @InjectRepository(WorkingHourClinic)
    private repositoryWHClinic: Repository<WorkingHourClinic>,

    @InjectRepository(WorkingHourEmployee)
    private repositoryWHEmployee: Repository<WorkingHourEmployee>,

    private clinicService: ClinicService,
  ) {}

  async createWorkingHourEmployee(createWHDto: CreateWHEmployeeDto) {
    const clinic: Clinic | null = (
      await this.clinicService.findOne(createWHDto.clinic_id)
    ).data;
    if (!clinic) {
      throw new NotFoundException(
        `a Clinic with this id ${createWHDto.clinic_id} not found!`,
      );
    }

    const HWEmplyee = this.repositoryWHEmployee.create(createWHDto);
    await this.repositoryWHEmployee.save(HWEmplyee);

    return {
      success: true,
      data: HWEmplyee,
      timestamp: new Date().toISOString(),
    };
  }

  async findAllWorkingHourEmployee() {
    const HWEmplyees: WorkingHourEmployee[] =
      await this.repositoryWHEmployee.find();

    return {
      success: true,
      data: HWEmplyees,
      timestamp: new Date().toISOString(),
    };
  }

  async findOneWorkingHourEmployee(id: string) {
    const HWEmplyee: WorkingHourEmployee | null =
      await this.repositoryWHEmployee.findOne({
        where: { id },
        relations: {
          clinic: true,
        },
      });

    if (!HWEmplyee) {
      throw new NotFoundException(`a Working Hours with id ${id} not found!`);
    }

    return {
      success: true,
      data: HWEmplyee,
      timestamp: new Date().toISOString(),
    };
  }

  async updateWorkingHourEmployee(
    id: string,
    updateWHDto: UpdateWHEmployeeDto,
  ) {
    const HWEmplyee = (await this.findOneWorkingHourEmployee(id)).data;
    if (!HWEmplyee) {
      throw new NotFoundException(`a Woring Hour with id ${id} not found!`);
    }

    if (updateWHDto?.clinic_id !== undefined) {
      const clinic = (await this.clinicService.findOne(updateWHDto.clinic_id))
        .data;

      if (!clinic) {
        throw new NotFoundException(`a clinic with id ${id} not found!`);
      }
    }

    Object.assign(HWEmplyee, updateWHDto);
    await this.repositoryWHEmployee.save(HWEmplyee);

    return {
      success: true,
      data: HWEmplyee,
      timestamp: new Date().toISOString(),
    };
  }

  async removeWorkingHourEmployee(id: string) {
    const res = await this.repositoryWHEmployee.delete(id);
    if (res.affected === 0) {
      throw new NotFoundException(`a Working Hour with id ${id} not found!`);
    }

    return {
      success: true,
      timestamp: new Date().toISOString(),
    };
  }

  async createWorkingHourClinic(createWHDto: CreateWHClinicDto) {
    const clinic: Clinic | null = (
      await this.clinicService.findOne(createWHDto.clinic_id)
    ).data;
    if (!clinic) {
      throw new NotFoundException(
        `a Clinic with this id ${createWHDto.clinic_id} not found!`,
      );
    }

    const HWClinic = this.repositoryWHClinic.create(createWHDto);
    await this.repositoryWHClinic.save(HWClinic);

    return {
      success: true,
      data: HWClinic,
      timestamp: new Date().toISOString(),
    };
  }

  async findAllWorkingHourClinic() {
    const HWClinic: WorkingHourClinic[] = await this.repositoryWHClinic.find();

    return {
      success: true,
      data: HWClinic,
      timestamp: new Date().toISOString(),
    };
  }

  async findOneWorkingHourClinic(id: string) {
    const HWClinic: WorkingHourClinic | null =
      await this.repositoryWHClinic.findOne({
        where: { id },
        relations: {
          clinic: true,
        },
      });

    if (!HWClinic) {
      throw new NotFoundException(`a Working Hours with id ${id} not found!`);
    }

    return {
      success: true,
      data: HWClinic,
      timestamp: new Date().toISOString(),
    };
  }

  async updateWorkingHourClinic(id: string, updateWHDto: UpdateWHClinicDto) {
    const HWClinic = (await this.findOneWorkingHourClinic(id)).data;
    if (!HWClinic) {
      throw new NotFoundException(`a Woring Hour with id ${id} not found!`);
    }

    if (updateWHDto?.clinic_id !== undefined) {
      const clinic = (await this.clinicService.findOne(updateWHDto.clinic_id))
        .data;

      if (!clinic) {
        throw new NotFoundException(`a clinic with id ${id} not found!`);
      }
    }

    Object.assign(HWClinic, updateWHDto);
    await this.repositoryWHClinic.save(HWClinic);

    return {
      success: true,
      data: HWClinic,
      timestamp: new Date().toISOString(),
    };
  }

  async removeWorkingHourClinic(id: string) {
    const res = await this.repositoryWHClinic.delete(id);
    if (res.affected === 0) {
      throw new NotFoundException(`a Working Hour with id ${id} not found!`);
    }

    return {
      success: true,
      timestamp: new Date().toISOString(),
    };
  }
}
