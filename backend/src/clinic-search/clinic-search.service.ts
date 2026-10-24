
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SearchPagination } from './dto/search.dto.js';
import { DoctorService } from '../doctor/doctor.service.js';

@Injectable()
export class ClinicSearchService {

  constructor (private readonly doctorService: DoctorService){}

  // this function for pagination 
  async searchDoctors(dto: SearchPagination) {
      const {
      page = 1,
      limit = 10,
      name,
      specialty,
      city,
    } = dto;



    const doctors = (await this.doctorService.findAll()).data;
    


  }


}
