import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Clinic } from '../clinic/entities/clinic.entity.js';
import { Doctor } from '../doctor/entities/doctor.entity.js';

// i have to make this for the search page 

@Injectable()
export class ClinicSearchService {
    constructor(
        @InjectRepository(Clinic)
        private readonly clinicRepository: Repository<Clinic>,
    ) {}

    async search(
        city?: string,
        specialty?: string,
        doctorName?: string,
        description?: string,
    ) {
        const query = this.clinicRepository
            .createQueryBuilder('clinic')
            .leftJoinAndSelect('clinic.doctors', 'doctor')
            .distinct(true);

        if (city?.trim()) {
            query.andWhere('LOWER(clinic.city) LIKE LOWER(:city)', {
                city: `%${city.trim()}%`,
            });
        }

        if (description?.trim()) {
            query.andWhere('LOWER(clinic.description) LIKE LOWER(:description)', {
                description: `%${description.trim()}%`,
            });
        }

        if (specialty?.trim()) {
            query.andWhere('doctor.specialty_id = :specialty', {
                specialty: specialty.trim(),
            });
        }

        if (doctorName?.trim()) {
            query.andWhere(
                `(LOWER(doctor.first_name) LIKE LOWER(:doctorName)
                OR LOWER(doctor.last_name) LIKE LOWER(:doctorName)
                OR LOWER(CONCAT(doctor.first_name, ' ', doctor.last_name)) LIKE LOWER(:doctorName))`,
                { doctorName: `%${doctorName.trim()}%` },
            );
        }

        const clinics = await query.getMany();

        return {
            success: true,
            data: clinics,
            timestamp: new Date().toISOString(),
        };
    }
}
