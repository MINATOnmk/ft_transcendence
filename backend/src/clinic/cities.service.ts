import {
  ConflictException,
  Injectable,
  NotFoundException,
  OnApplicationBootstrap,
  Logger,
} from "@nestjs/common";
import { CreateCitiesDto } from "./dto/cities-dto/create-cities.dto.js";
import { UpdateCitiesDto } from "./dto/cities-dto/update-cities.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Cities } from "./entities/cities.entity.js";
@Injectable()
export class CitiesService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(Cities)
    private citiesRepository: Repository<Cities>,
  ) {}

  private readonly logger = new Logger(CitiesService.name);

  // * ############################################################ on boatstrap
  async onApplicationBootstrap() {
    const MOROCCAN_CITIES = [
      "Agadir",
      "Al Hoceima",
      "Azilal",
      "Beni Mellal",
      "Berkane",
      "Berrechid",
      "Boujdour",
      "Boulemane",
      "Casablanca",
      "Chefchaouen",
      "Chichaoua",
      "Dakhla",
      "El Hajeb",
      "El Jadida",
      "Errachidia",
      "Essaouira",
      "Fes",
      "Figuig",
      "Fnideq",
      "Fquih Ben Salah",
      "Guelmim",
      "Guercif",
      "Ifrane",
      "Inezgane",
      "Jerada",
      "Kelaat Sraghna",
      "Kenitra",
      "Khemisset",
      "Khenifra",
      "Khouribga",
      "Ksar El Kebir",
      "Laayoune",
      "Larache",
      "Marrakech",
      "Martil",
      "Mdiq",
      "Meknes",
      "Midelt",
      "Mohammedia",
      "Nador",
      "Ouarzazate",
      "Oued Zem",
      "Ouezzane",
      "Oujda",
      "Rabat",
      "Safi",
      "Sale",
      "Sefrou",
      "Settat",
      "Sidi Bennour",
      "Sidi Ifni",
      "Sidi Kacem",
      "Sidi Slimane",
      "Skhirat",
      "Smara",
      "Tan-Tan",
      "Tangier",
      "Taounate",
      "Taourirt",
      "Taroudant",
      "Tarfaya",
      "Taza",
      "Temara",
      "Tetouan",
      "Tinghir",
      "Tiznit",
      "Youssoufia",
      "Zagora",
    ] as const;

    await this.citiesRepository
      .createQueryBuilder()
      .insert()
      .values(MOROCCAN_CITIES.map((ele) => ({ name: ele, region: "" })))
      .orIgnore()
      .execute();
    
      this.logger.log(`onApplicationBootstrap: ${MOROCCAN_CITIES.length} cities inserted or already exist in the database.`);
  }

  // * ############################################################
  async create(createCitiesDto: CreateCitiesDto) {
    const { name } = createCitiesDto;

    const exists: Cities | null = await this.citiesRepository.findOne({
      where: { name },
    });
    if (exists) {
      throw new NotFoundException(`a city ${name} aleady exists.`);
    }

    const city = await this.citiesRepository.save(
      this.citiesRepository.create(createCitiesDto),
    );

    return { success: true, data: city, timestamp: new Date().toISOString() };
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
