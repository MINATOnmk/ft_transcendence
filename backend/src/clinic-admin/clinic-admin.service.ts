import { Injectable } from '@nestjs/common';
import { CreateClinicAdminDto } from './dto/create-clinic-admin.dto.js';
import { UpdateClinicAdminDto } from './dto/update-clinic-admin.dto.js';

@Injectable()
export class ClinicAdminService {
  create(createClinicAdminDto: CreateClinicAdminDto) {
    console.log(createClinicAdminDto);

    return 'This action adds a new clinicAdmin';
  }

  findAll() {
    return `This action returns all clinicAdmin`;
  }

  findOne(id: number) {
    return `This action returns a #${id} clinicAdmin`;
  }

  update(id: number, updateClinicAdminDto: UpdateClinicAdminDto) {
    console.log(updateClinicAdminDto);

    return `This action updates a #${id} clinicAdmin`;
  }

  remove(id: number) {
    return `This action removes a #${id} clinicAdmin`;
  }
}
