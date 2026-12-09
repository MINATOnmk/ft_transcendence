import { Injectable, OnApplicationBootstrap, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateSpecialtyDto } from "./dto/create-specialty.dto.js";
import { UpdateSpecialtyDto } from "./dto/update-specialty.dto.js";
import { Specialties } from "./entities/specialty.entity.js";
import { In, Repository } from "typeorm";
import { NotFoundException } from "@nestjs/common";
import { ConflictException } from "@nestjs/common";

@Injectable()
export class SpecialtiesService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(Specialties)
    private specialtiesRepository: Repository<Specialties>,
  ) {}
  private readonly logger = new Logger(SpecialtiesService.name);

  async onApplicationBootstrap() {
    const SPECIALITIES = [
      "General Practitioner",
      "Cardiology",
      "Dermatology",
      "Pediatrics",
      "Neurology",
      "Psychiatry",
      "Psychology",
      "Ophthalmology",
      "Otolaryngology (ENT)",
      "Orthopedics",
      "Gynecology",
      "Obstetrics",
      "Urology",
      "Gastroenterology",
      "Pulmonology",
      "Endocrinology",
      "Nephrology",
      "Oncology",
      "Radiology",
      "Anesthesiology",
      "Rheumatology",
      "Hematology",
      "Infectious Disease",
      "General Surgery",
      "Plastic Surgery",
      "Neurosurgery",
      "Cardiothoracic Surgery",
      "Vascular Surgery",
      "Dentistry",
      "Orthodontics",
      "Periodontics",
      "Oral Surgery",
      "Physical Medicine and Rehabilitation",
      "Physiotherapy",
      "Emergency Medicine",
      "Sports Medicine",
      "Geriatrics",
      "Family Medicine",
      "Occupational Medicine",
      "Allergy and Immunology",
      "Nutrition and Dietetics",
      "Medical Genetics",
      "Pathology",
      "Nuclear Medicine",
      "Palliative Care",
    ] as const;

    await this.specialtiesRepository
      .createQueryBuilder()
      .insert()
      .values(SPECIALITIES.map((name) => ({ name })))
      .orIgnore()
      .execute();

    this.logger.log(`onApplicationBootstrap: ${SPECIALITIES.length} specialties inserted or already exist in the database.`);
  }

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
