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
<<<<<<< HEAD
=======
    return { success: true, res: this.clinicAdminService.create(createClinicAdminDto) };
>>>>>>> main
  }

  @Get()
  findAll() {
    return this.clinicAdminService.findAll();
<<<<<<< HEAD
=======
    return { success: true, res: this.clinicAdminService.findAll() };
>>>>>>> main
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
<<<<<<< HEAD
    return this.clinicAdminService.findOne(+id);
=======
    return { success: true, res: this.clinicAdminService.findOne(id) };
>>>>>>> main
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClinicAdminDto: UpdateClinicAdminDto) {
<<<<<<< HEAD
    return this.clinicAdminService.update(+id, updateClinicAdminDto);
=======
    return { success: true, res: this.clinicAdminService.update(id, updateClinicAdminDto) };
>>>>>>> main
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
<<<<<<< HEAD
    return this.clinicAdminService.remove(+id);
=======
    return { success: true, res: this.clinicAdminService.remove(id) };
>>>>>>> main
  }
}
