import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateSpecialtyDto } from "./dto/create-specialty.dto.js";
import { UpdateSpecialtyDto } from "./dto/update-specialty.dto.js";
import { Specialties } from "./entities/specialty.entity.js";
import { In, Repository } from "typeorm";
import { NotFoundException } from "@nestjs/common";
import { ConflictException } from "@nestjs/common";

@Injectable()
export class SpecialtiesService {
  constructor(
    @InjectRepository(Specialties)
    private specialtiesRepository: Repository<Specialties>,
  ) {}

  async create(createSpecialtyDto: CreateSpecialtyDto) {
    const { name } = createSpecialtyDto;

    const exists: Specialties | null = await this.specialtiesRepository.findOne(
      {
        where: { name },
      },
    );
    if (exists) {
      throw new NotFoundException(`a specialities ${name} aleady exists.`);
    }

    const specialty = await this.specialtiesRepository.save(
      this.specialtiesRepository.create(createSpecialtyDto),
    );

    return {
      success: true,
      data: specialty,
      timestamp: new Date().toISOString(),
    };
  }

  async findAll() {
    const specialties: Specialties[] = await this.specialtiesRepository.find();
    return {
      success: true,
      data: specialties,
      timestamp: new Date().toISOString(),
    };
  }

  async findOne(id: string) {
    const specialties: Specialties | null =
      await this.specialtiesRepository.findOne({
        where: { id },
        relations: {
          clinics: true,
          doctors: true,
        },
      });
    if (!specialties) {
      throw new NotFoundException(`a specialties with id ${id} not found`);
    }
    return {
      success: true,
      data: specialties,
      timestamp: new Date().toISOString(),
    };
  }

  async findManyByIds(ids: string[]) {
    const specialties: Specialties[] = await this.specialtiesRepository.find({
      where: { id: In(ids) },
    });

    if (specialties.length !== ids.length)
      throw new NotFoundException("one or more specialties do not exist");

    return specialties;
  }

  async update(id: string, updateSpecialtyDto: UpdateSpecialtyDto) {
    const specialty: Specialties = (await this.findOne(id)).data;

    if (
      updateSpecialtyDto?.name !== undefined &&
      updateSpecialtyDto?.name !== null &&
      updateSpecialtyDto?.name !== specialty.name
    ) {
      const exist = await this.specialtiesRepository.findOneBy({
        name: updateSpecialtyDto?.name,
      });
      if (exist) {
        throw new ConflictException(
          `a specialities ${updateSpecialtyDto?.name} already exist.`,
        );
      }
    }

    Object.assign(specialty, updateSpecialtyDto);
    await this.specialtiesRepository.save(specialty);
    return {
      success: true,
      data: specialty,
      timestamp: new Date().toISOString(),
    };
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.specialtiesRepository.delete({ id });

    return { success: true, timestamp: new Date().toISOString() };
  }
}
