<<<<<<< HEAD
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
=======
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateClinicAdminDto } from "./dto/create-clinic-admin.dto.js";
import { UpdateClinicAdminDto } from "./dto/update-clinic-admin.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ClinicAdmin } from "./entities/clinic-admin.entity.js";

@Injectable()
export class ClinicAdminService {
  constructor(
    @InjectRepository(ClinicAdmin)
    private clinicAdminRepository: Repository<ClinicAdmin>,
  ) {}

  async create(createClinicAdminDto: CreateClinicAdminDto) {
    const sameData = await this.clinicAdminRepository.findOneBy([
      { cin: createClinicAdminDto.cin },
      { user_id: createClinicAdminDto.user_id },
    ]);
    console.log('sameData');
    console.log(sameData);
    if (sameData) {
      throw new ConflictException("Admin email/cin already exists");
    }

    const admin: ClinicAdmin =
      this.clinicAdminRepository.create(createClinicAdminDto);
    await this.clinicAdminRepository.save(admin);
    return { success: true, timestamp: new Date().toISOString(), admin };
  }

  async findAll() {
    const admins: ClinicAdmin[] = await this.clinicAdminRepository.find();
    return { success: true, timestamp: new Date().toISOString(), admins };
  }

  async findOne(id: string) {
    const admins: ClinicAdmin | null =
      await this.clinicAdminRepository.findOneBy({ id });
    return { success: true, timestamp: new Date().toISOString(), admins };
  }

  async update(id: string, updateClinicAdminDto: UpdateClinicAdminDto) {
    const admin = await this.clinicAdminRepository.findOneBy({ id });
    if (!admin) {
      throw new NotFoundException(`a admin with id ${id} not found`);
    }

    if (
      updateClinicAdminDto?.cin !== undefined ||
      updateClinicAdminDto?.user_id !== undefined
    ) {
      const sameData = await this.clinicAdminRepository.findOneBy([
        { cin: updateClinicAdminDto?.cin },
        { user_id: updateClinicAdminDto?.user_id },
      ]);
      if (sameData) {
        throw new ConflictException("Admin email/cin already exists");
      }
    }

    Object.assign(admin, updateClinicAdminDto);
    await this.clinicAdminRepository.save(admin);
    return { success: true, timestamp: new Date().toISOString(), admin };
  }

  async remove(id: string) {
    const res = await this.clinicAdminRepository.delete(id);
    if (res.affected === 0) {
      throw new NotFoundException(`a user with id ${id} not found`);
    }
    return { success: true, timestamp: new Date().toISOString() };
>>>>>>> main
  }
}
