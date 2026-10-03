import { Injectable } from '@nestjs/common';
import { CreateReceptionDto } from './dto/create-reception.dto.js';
import { UpdateReceptionDto } from './dto/update-reception.dto.js';

@Injectable()
export class ReceptionService {
  create(createReceptionDto: CreateReceptionDto) {
    console.log(createReceptionDto)

    return 'This action adds a new reception';
  }

  findAll() {
    return `This action returns all reception`;
  }

  findOne(id: number) {
    return `This action returns a #${id} reception`;
  }

  update(id: number, updateReceptionDto: UpdateReceptionDto) {
    console.log(updateReceptionDto)
    return `This action updates a #${id} reception`;
  }

  remove(id: number) {
    return `This action removes a #${id} reception`;
  }
}
