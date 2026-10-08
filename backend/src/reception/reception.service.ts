import {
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

@Injectable()
export class ReceptionService {
  constructor(
    @InjectRepository(Reception)
    private receptionRepository: Repository<Reception>,
    private clinicService: ClinicService,
  ) {}

  // * ############################################################
  async create(createReceptionDto: CreateReceptionDto) {
    // console.log(createReceptionDto)

    const clinic: Clinic | null = (
      await this.clinicService.findOne(createReceptionDto.clinic_id)
    ).data;
    if (!clinic) {
      throw new NotFoundException(
        `a clinic with id ${createReceptionDto.clinic_id} not found!`,
      );
    }

    const samData: Reception | null = await this.receptionRepository.findOne({
      where: [{ cin: createReceptionDto.cin }],
    });
    if (samData) {
      throw new ConflictException(
        `a reception with this cin ${createReceptionDto.cin} already exist!`,
      );
    }

    const Reception: Reception =
      this.receptionRepository.create(createReceptionDto);
    await this.receptionRepository.save(Reception);

    return {
      success: true,
      data: Reception,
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
  async update(id: string, updateReceptionDto: UpdateReceptionDto) {
    const reception: Reception | null = await this.receptionRepository.findOne({
      where: { id },
    });
    if (!reception) {
      throw new ConflictException(`a reception with id ${id} not found!`);
    }

    if (updateReceptionDto?.clinic_id !== undefined) {
      const clinic: Clinic | null = (
        await this.clinicService.findOne(updateReceptionDto?.clinic_id)
      ).data;
      if (!clinic) {
        throw new NotFoundException(
          `a clinic with id ${updateReceptionDto.clinic_id} not found!`,
        );
      }
    }

    if (updateReceptionDto?.cin !== undefined) {
      const samData: Reception | null = await this.receptionRepository.findOne({
        where: [{ cin: updateReceptionDto.cin }],
      });
      if (samData) {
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
    const res = await this.receptionRepository.delete({ id });
    if (res.affected === 0) {
      throw new NotFoundException(`a reception with id ${id} not found!`);
    }
    return { success: true, timestamp: new Date().toISOString() };
  }
}
