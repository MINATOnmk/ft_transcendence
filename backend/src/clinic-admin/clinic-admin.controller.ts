import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ClinicAdminService } from './clinic-admin.service.js';
import { CreateClinicAdminDto } from './dto/create-clinic-admin.dto.js';
import { UpdateClinicAdminDto } from './dto/update-clinic-admin.dto.js';

@Controller('clinic-admin')
export class ClinicAdminController {
  constructor(private readonly clinicAdminService: ClinicAdminService) {}

  @Post()
  create(@Body() createClinicAdminDto: CreateClinicAdminDto) {
    return this.clinicAdminService.create(createClinicAdminDto);
  }

  @Get()
  findAll() {
    return this.clinicAdminService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clinicAdminService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClinicAdminDto: UpdateClinicAdminDto) {
    return this.clinicAdminService.update(+id, updateClinicAdminDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clinicAdminService.remove(+id);
  }
}
