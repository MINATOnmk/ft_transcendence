import { Injectable } from '@nestjs/common';
import { CreateDoctorDto } from './dto/create-doctor.dto.js';
import { UpdateDoctorDto } from './dto/update-doctor.dto.js';

@Injectable()
export class DoctorService {
  create(createDoctorDto: CreateDoctorDto) {
    console.log(createDoctorDto)

    return 'This action adds a new doctor';
  }

  findAll() {
    return `This action returns all doctor`;
  }

  findOne(id: number) {
    return `This action returns a #${id} doctor`;
  }

  update(id: number, updateDoctorDto: UpdateDoctorDto) {
    console.log(updateDoctorDto)

    return `This action updates a #${id} doctor`;
  }

  remove(id: number) {
    return `This action removes a #${id} doctor`; 
  }
}
