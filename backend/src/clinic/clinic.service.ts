import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateClinicDto } from "./dto/clinic-dto/create-clinic.dto.js";
import { UpdateClinicDto } from "./dto/clinic-dto/update-clinic.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Clinic } from "./entities/clinic.entity.js";
import { ILike, In, Repository } from "typeorm";
import { ClinicAdminService } from "../clinic-admin/clinic-admin.service.js";
import { Specialties } from "../specialties/entities/specialty.entity.js";
import { SpecialtiesService } from "../specialties/specialties.service.js";
import { CitiesService } from "./cities.service.js";
import { PaginationDto } from "@/common/dtos/pagination.dto.js";
import { Doctor } from "@/doctor/entities/doctor.entity.js";
import { Reception } from "@/reception/entities/reception.entity.js";
import { User } from "@/users/entities/user.entity.js";

@Injectable()
export class ClinicService {
  constructor(
    @InjectRepository(Clinic)
    private clinicRepository: Repository<Clinic>,
    @InjectRepository(Doctor)
    private doctorRepository: Repository<Doctor>,
    private ClinicAdminService: ClinicAdminService,
    private specialtiesService: SpecialtiesService,
    private citiesService: CitiesService,
  ) {}

  // * ############################################################
  async create(dto: CreateClinicDto) {
    const { clinic_Admin_id, city_id, specialtyIds } = dto;

    await this.ClinicAdminService.findOne(clinic_Admin_id);
    await this.citiesService.findOne(city_id);

    const existingClinic = await this.clinicRepository.findOneBy({ clinic_Admin_id });
    if (existingClinic) {
      throw new ConflictException("This clinic admin already has a clinic.");
    }

    const specialties: Specialties[] =
      await this.specialtiesService.findManyByIds(specialtyIds);

    const clinic = await this.clinicRepository.save(
      this.clinicRepository.create({ ...dto, specialties }),
    );

    return { success: true, data: clinic, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async findAll() {
    const clinics: Clinic[] = await this.clinicRepository.find();
    return {
      success: true,
      data: clinics,
      timestamp: new Date().toISOString(),
    };
  }

  async findWhitPagination(dto: PaginationDto) : Promise<any> {
    // return await this.clinicRepository.find ({
      
    //   skip : skip,
    //   take : dto.limit,
    //   relations : {
      //     created_by : true,
      //     city : true,
      //   }
      // })
    const skip: number = (dto.page - 1) * dto.limit;
    const search = dto.search?.trim();

     const [clinics, total] = await this.clinicRepository.findAndCount({
      where : search ? [
        { name: ILike(`%${search}%`) },
      ] : {},
      skip,
      take: dto.limit,
      order: {
        created_at: dto.sortOrder ?? "DESC",
      },
      relations: {
        created_by: true,
        city: true,
      },
    });

    const counts = await this.doctorRepository
      .createQueryBuilder("doctor")
      .select("doctor.clinic_id", "clinicId")
      .addSelect("COUNT(*)", "count")
      .groupBy("doctor.clinic_id")
      .getRawMany();

    const countMap = new Map(
      counts.map((item) => [item.clinicId, Number(item.count)]),
    );

    const data =  clinics.map((clinic) => ({
      ...clinic,
      doctorsCount: countMap.get(clinic.id) ?? 0,
    }));

    return {
      data,
      meta: {
      totalItems: total,
      itemCount: data.length,
      itemsPerPage: dto.limit,
      totalPages: Math.ceil(total / dto.limit),
      currentPage: dto.page,
      hasNextPage: dto.page * dto.limit < total,
      hasPreviousPage: dto.page > 1,
    },
    }
  }

  // * ############################################################
  async findOne(id: string) {
    const clinic: Clinic | null = await this.clinicRepository.findOne({
      where: { id },
      relations: {
        created_by: true,
        city: true,
        specialties: true,
        doctors: true,
        receptions: true,
        working_hours: true,
      },
    });
    if (!clinic) {
      throw new NotFoundException(`a clinic with id ${id} not found`);
    }
    return { success: true, data: clinic, timestamp: new Date().toISOString() };
  }

  async findOneByAdminId(id: string) {
    await this.ClinicAdminService.findOne(id);

    const clinic: Clinic | null = await this.clinicRepository.findOne({
      where: { clinic_Admin_id: id },
      relations: {
        // created_by: true,
        city: true,
        specialties: true,
      },
    });
    if (!clinic) {
      throw new NotFoundException(`a clinic with admin id ${id} not found!`);
    }
    return { success: true, data: clinic, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async update(id: string, updateClinicDto: UpdateClinicDto) {
    const { specialtyIds, city_id, ...dto } = updateClinicDto;

    const clinic: Clinic = (await this.findOne(id)).data;

    if (
      dto?.clinic_Admin_id !== undefined &&
      dto?.clinic_Admin_id !== null &&
      dto?.clinic_Admin_id !== clinic.clinic_Admin_id
    ) {
      const exist = await this.clinicRepository.findOneBy({
        clinic_Admin_id: dto?.clinic_Admin_id,
      });
      if (exist) {
        throw new ConflictException(
          `a clinic wit admin ${dto?.clinic_Admin_id} already exist in another clinic.`,
        );
      }
    }

    if (specialtyIds !== undefined && specialtyIds !== null) {
      const specialties: Specialties[] =
        await this.specialtiesService.findManyByIds(specialtyIds);
      clinic.specialties = specialties;
    }

    if (
      city_id !== undefined &&
      city_id !== null &&
      city_id !== clinic.city_id
    ) {
      const city = (await this.citiesService.findOne(city_id)).data;
      clinic.city = city;
    }

    Object.assign(clinic, dto);
    await this.clinicRepository.save(clinic);
    return { success: true, data: clinic, timestamp: new Date().toISOString() };
  }

  // * ############################################################
  async remove(id: string) {
    const deleted = await this.clinicRepository.manager.transaction(async (manager) => {
      const doctors = await manager.find(Doctor, { where: { clinic_id: id } });
      const receptions = await manager.find(Reception, { where: { clinic_id: id } });
      const staffUserIds = [...doctors, ...receptions].map((staff) => staff.user_id);

      if (staffUserIds.length > 0) {
        await manager.delete(User, { id: In(staffUserIds) });
      }

      const res = await manager.delete(Clinic, { id });
      return (res.affected ?? 0) > 0;
    });

    if (!deleted) {
      throw new NotFoundException(`a clinic with id ${id} not found`);
    }
    return { success: true, timestamp: new Date().toISOString() };
  }

  async countClinics(): Promise<number> {
    return this.clinicRepository.count();
  }
}
