import { Injectable } from '@nestjs/common';
import { CreateClinicDto } from './dto/create-clinic.dto.js';
import { UpdateClinicDto } from './dto/update-clinic.dto.js';

@Injectable()
export class ClinicService {
  create(createClinicDto: CreateClinicDto) {
    console.log(createClinicDto)
    return 'This action adds a new clinic';
  }

  findAll() {
    return `This action returns all clinic`;
  }

  findOne(id: number) {
    return `This action returns a #${id} clinic`;
  }

  update(id: number, updateClinicDto: UpdateClinicDto) {
    console.log(updateClinicDto)

    return `This action updates a #${id} clinic`;
  }

  remove(id: number) {
    return `This action removes a #${id} clinic`;
  }
}
