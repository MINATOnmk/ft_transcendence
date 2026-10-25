
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SearchPagination } from './dto/search.dto.js';
import { DoctorService } from '../doctor/doctor.service.js';

@Injectable()
export class ClinicSearchService {

  constructor (private readonly doctorService: DoctorService){}

  // this function for pagination 
  async searchDoctors(dto: SearchPagination) {
    return this.doctorService.searchDoctors(dto);
  }


}
