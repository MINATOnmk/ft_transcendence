import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateDoctorDto } from "./dto/create-doctor.dto.js";
import { UpdateDoctorDto } from "./dto/update-doctor.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Doctor } from "./entities/doctor.entity.js";
import { Repository } from "typeorm";
import { ClinicService } from "../clinic/clinic.service.js";
import { Clinic } from "../clinic/entities/clinic.entity.js";
import { SearchPagination } from "../clinic-search/dto/search.dto.js";
import { timestamp } from "rxjs";

@Injectable()
export class DoctorService {
  constructor(
    @InjectRepository(Doctor)
    private DoctorRepository: Repository<Doctor>,
    private clinicService: ClinicService,
  ) {}

  // * ############################################################
  async create(createDoctorDto: CreateDoctorDto) {
    // console.log(createDoctorDto);

    const clinic: Clinic | null = (
      await this.clinicService.findOne(createDoctorDto.clinic_id)
    ).data;

    if (!clinic) {
      throw new NotFoundException(
        `a clinic with id ${createDoctorDto.clinic_id} not found!`,
      );
    }

    // const specialty: Clinic | null = (await this.specialtyService.findOne(createDoctorDto.specialty_id)).data;
    // if (!specialty) {
    //     throw new NotFoundException(`a specialty with id ${createDoctorDto.specialty_id} not found!`);
    // }

    const samData: Doctor | null = await this.DoctorRepository.findOne({
      where: [{ cin: createDoctorDto.cin }],
    });

    if (samData) {
      throw new ConflictException(
        `a Docotr with this cin ${createDoctorDto.cin} already exist!`,
      );
    }

    const doctor: Doctor = this.DoctorRepository.create(createDoctorDto);
    await this.DoctorRepository.save(doctor);

    return {
      success: true,
      data: doctor,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async findAll() {
    const doctors: Doctor[] = await this.DoctorRepository.find();
    return {
      success: true,
      data: doctors,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async findOne(id: string) {
    const doctors: Doctor | null = await this.DoctorRepository.findOne({
      where: { id },
      relations: {
        clinic: true,
        // Specialty: true, 
        // user: true 
      },
    });

    if (!doctors) {
      throw new NotFoundException(`a doctor with this id ${id} not found`);
    }

    return {
      success: true,
      data: doctors,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async update(id: string, updateDoctorDto: UpdateDoctorDto) {
    const doctor: Doctor | null = await this.DoctorRepository.findOne({
      where: { id },
    });

    if (!doctor) {
      throw new ConflictException(`a Docotr with id ${id} not found!`);
    }

    if (updateDoctorDto?.clinic_id !== undefined) {
      const clinic: Clinic | null = (
        await this.clinicService.findOne(updateDoctorDto?.clinic_id)
      ).data;
      if (!clinic) {
        throw new NotFoundException(
          `a clinic with id ${updateDoctorDto.clinic_id} not found!`,
        );
      }
    }

    if (updateDoctorDto?.specialty_id !== undefined) {
      // const specialty: Clinic | null = (await this.specialtyService.findOne(updateDoctorDto.specialty_id)).data;
      // if (!specialty) {
      //     throw new NotFoundException(`a specialty with id ${updateDoctorDto.specialty_id} not found!`);
      // } 
    }

    if (updateDoctorDto?.cin !== undefined) {
        const samData: Doctor | null = await this.DoctorRepository.findOne({
          where: [{ cin: updateDoctorDto.cin }],
        });
        
        if (samData) {
          throw new ConflictException(
            `a Docotr with this cin ${updateDoctorDto.cin} already exist!`,
          );
        }
    }


    Object.assign(doctor, updateDoctorDto);
    await this.DoctorRepository.save(doctor);

    return {
      success: true,
      data: doctor,
      timestamp: new Date().toISOString(),
    };
  }

  // * ############################################################
  async remove(id: string) {
    const res = await this.DoctorRepository.delete({ id });
    if (res.affected === 0) {
      throw new NotFoundException(`a doctor with id ${id} not found!`);
    }
    return { success: true, timestamp: new Date().toISOString() };
  }






  // this my function for pagination 

  async searchDoctors(dto: SearchPagination){
    const {
      page = 1,
      limit = 10,
      name,
      speciality,
      city,
    } = dto;

    const query = this.DoctorRepository
      .createQueryBuilder("doctor")
      .leftJoinAndSelect("doctor.clinic", "clinic");

      if (name){
        query.andWhere("doctor.name ILIKE :name",{
          name: `%${name}`,
        });
      }

      if (speciality){
        query.andWhere("doctor.speciality ILIKE :speciality",{
          speciality: `%${speciality}`,
        });
      }

      if (city){
        query.andWhere("clinic.city ILIKE :city",{
          city: `${city}`,
        });
      }

      const [doctor, total] = await query
        .skip((page - 1) * limit)
        .take(limit)
        .getManyAndCount();


        return {
          success: true,
          data: DoctorService,
          pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
          },
          timestamp: new Date().toISOString(),
        };

  }
}
