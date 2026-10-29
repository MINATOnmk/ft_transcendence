import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateCitiesDto } from "./dto/cities-dto/create-cities.dto.js";
import { UpdateCitiesDto } from "./dto/cities-dto/update-cities.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Cities } from "./entities/cities.entity.js";

@Injectable()
export class CitiesService {
  constructor(
    @InjectRepository(Cities)
    private citiesRepository: Repository<Cities>,
  ) {}

  // * ############################################################
  async create(createCitiesDto: CreateCitiesDto) {
    const { name } = createCitiesDto;

    const city: Cities | null = await this.citiesRepository.findOne({
      where: { name },
    });
    if (city) {
      throw new NotFoundException(`a city ${name} aleady exists.`);
    }

    const clinic = await this.citiesRepository.save(
      this.citiesRepository.create(createCitiesDto),
    );

    return { success: true, data: clinic, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async findAll() {
    const cities: Cities[] = await this.citiesRepository.find({
      order: { name: "ASC" },
    });
    return {
      success: true,
      data: cities,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async findOne(id: string) {
    const city: Cities | null = await this.citiesRepository.findOne({
      where: { id },
      relations: {
        clinics: true,
      },
    });
    if (!city) {
      throw new NotFoundException(`a cities with id ${id} not found`);
    }
    return { success: true, data: city, timestamp: new Date().toISOString() };
  }

  async findOneByName(name: string) {
    const city: Cities | null = await this.citiesRepository.findOne({
      where: { name },
      relations: {
        clinics: true,
      },
    });
    if (!city) {
      throw new NotFoundException(`a city ${name} not found!`);
    }
    return { success: true, data: city, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async update(id: string, updateCitiesDto: UpdateCitiesDto) {
    const cities: Cities = (await this.findOne(id)).data;

    if (
      updateCitiesDto?.name !== undefined &&
      updateCitiesDto?.name !== null &&
      updateCitiesDto?.name !== cities.name
    ) {
      const exist = await this.citiesRepository.findOneBy({
        name: updateCitiesDto?.name,
      });
      if (exist) {
        throw new ConflictException(
          `a city ${updateCitiesDto?.name} already exist.`,
        );
      }
    }

    Object.assign(cities, updateCitiesDto);
    await this.citiesRepository.save(cities);
    return { success: true, data: cities, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async remove(id: string) {
    await this.findOne(id);
    await this.citiesRepository.delete({ id });

    return { success: true, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async removeByName(name: string) {
    await this.findOneByName(name);
    await this.citiesRepository.delete({ name });

    return { success: true, timestamp: new Date().toISOString() };
  }
}
