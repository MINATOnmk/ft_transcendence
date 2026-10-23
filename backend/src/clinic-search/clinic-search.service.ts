
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from '../doctor/entities/doctor.entity.js';

@Injectable()
export class ClinicSearchService {
  constructor(
    @InjectRepository(Doctor)
    private readonly doctorRepository: Repository<Doctor>,
  ) {}

  async searchDoctors(
    name?: string,
    specialty?: string,
    city?: string,
  ): Promise<Doctor[]> {
    const query = this.doctorRepository
      .createQueryBuilder('doctor')
      .leftJoinAndSelect('doctor.clinic', 'clinic');

    if (name?.trim()) {
      query.andWhere(
        `(
          doctor.first_name ILIKE :name
          OR doctor.last_name ILIKE :name
        )`,
        { name: `%${name.trim()}%` },
      );
    }

    if (specialty?.trim()) {
      query.andWhere(
        'doctor.specialty ILIKE :specialty',
        { specialty: `%${specialty.trim()}%` },
      );
    }

    if (city?.trim()) {
      query.andWhere(
        'clinic.city ILIKE :city',
        { city: `%${city.trim()}%` },
      );
    }

    return query.getMany();
  }

  async allCities(){
    
  }
}
