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
import { Clinic } from "../clinic/entities/clinic.entity.js";
import { UsersService } from "../users/users.service.js";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../common/enums/role.enum.js";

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
          // user: true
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
    const reception: Reception = (await this.findOne(id)).data;

    if (
      updateReceptionDto?.clinic_id !== undefined &&
      updateReceptionDto?.clinic_id !== null &&
      updateReceptionDto?.clinic_id !== reception.clinic_id
    ) {
      await this.clinicService.findOne(updateReceptionDto.clinic_id);
    }

    if (
      updateReceptionDto?.cin !== undefined &&
      updateReceptionDto?.cin !== null &&
      updateReceptionDto?.cin !== reception.cin
    ) {
      const sameCIN: Reception | null = await this.receptionRepository.findOne({
        where: { cin: updateReceptionDto.cin },
      });
      if (sameCIN) {
        throw new ConflictException(
          `a reception with this cin ${updateReceptionDto.cin} already exist!`,
        );
      }
    }

    Object.assign(reception, updateReceptionDto);
    await this.receptionRepository.save(reception);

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
}
