import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import { Doctor } from '../doctor/entities/doctor.entity.js';
import { DoctorService } from '../doctor/doctor.service.js';
import { RegisterDoctorDto } from '../doctor/dto/register-doctor.dto.js';
import { UpdatePublicDoctorDto } from './dto/update-public-doctor.dto.js';
import { ApiKeyGuard } from './guards/api-key.guard.js';
import { ApiKeyThrottlerGuard } from './guards/api-key-throttler.guard.js';

type PublicDoctor = Pick<
  Doctor,
  | 'id'
  | 'first_name'
  | 'last_name'
  | 'phone'
  | 'specialty_id'
  | 'clinic_id'
  | 'language'
  | 'education'
  | 'about'
  | 'photo_url'
  | 'is_active'
  | 'created_at'
  | 'updated_at'
>;

function toPublicDoctor(doctor: Doctor): PublicDoctor {
  return {
    id: doctor.id,
    first_name: doctor.first_name,
    last_name: doctor.last_name,
    phone: doctor.phone,
    specialty_id: doctor.specialty_id,
    clinic_id: doctor.clinic_id,
    language: doctor.language,
    education: doctor.education,
    about: doctor.about,
    photo_url: doctor.photo_url,
    is_active: doctor.is_active,
    created_at: doctor.created_at,
    updated_at: doctor.updated_at,
  };
}

@ApiTags('Public API - Doctors')
@ApiSecurity('public-api-key')
@UseGuards(ApiKeyGuard, ApiKeyThrottlerGuard)
@Controller('public/doctors')
export class PublicDoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  @Get()
  @ApiOperation({ summary: 'List doctors' })
  @ApiResponse({ status: 200, description: 'Doctors returned successfully' })
  @ApiResponse({ status: 401, description: 'Missing or invalid API key' })
  @ApiResponse({ status: 429, description: 'Rate limit exceeded' })
  async findAll() {
    const result = await this.doctorService.findAll();
    return { ...result, data: result.data.map(toPublicDoctor) };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a doctor by ID' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiResponse({ status: 200, description: 'Doctor returned successfully' })
  @ApiResponse({ status: 401, description: 'Missing or invalid API key' })
  @ApiResponse({ status: 404, description: 'Doctor not found' })
  @ApiResponse({ status: 429, description: 'Rate limit exceeded' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.doctorService.findOne(id);
    return { ...result, data: toPublicDoctor(result.data) };
  }

  @Post()
  @ApiOperation({ summary: 'Register a doctor' })
  @ApiBody({ type: RegisterDoctorDto })
  @ApiResponse({ status: 201, description: 'Doctor registered successfully' })
  @ApiResponse({ status: 400, description: 'Invalid registration data' })
  @ApiResponse({ status: 401, description: 'Missing or invalid API key' })
  @ApiResponse({ status: 404, description: 'Clinic not found' })
  @ApiResponse({ status: 409, description: 'Email is already registered' })
  @ApiResponse({ status: 429, description: 'Rate limit exceeded' })
  async register(@Body() dto: RegisterDoctorDto) {
    const result = await this.doctorService.register(dto);
    return { ...result, data: toPublicDoctor(result.data.doctor) };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update doctor fields' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiBody({ type: UpdatePublicDoctorDto })
  @ApiResponse({ status: 200, description: 'Doctor updated successfully' })
  @ApiResponse({ status: 400, description: 'Invalid doctor data' })
  @ApiResponse({ status: 401, description: 'Missing or invalid API key' })
  @ApiResponse({ status: 404, description: 'Doctor or specialty not found' })
  @ApiResponse({ status: 409, description: 'Doctor CIN or email already exists' })
  @ApiResponse({ status: 429, description: 'Rate limit exceeded' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdatePublicDoctorDto,
  ) {
    const result = await this.doctorService.update(id, dto);
    return { ...result, data: toPublicDoctor(result.data) };
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a doctor and the associated user account',
  })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiResponse({ status: 200, description: 'Doctor deleted successfully' })
  @ApiResponse({ status: 401, description: 'Missing or invalid API key' })
  @ApiResponse({ status: 404, description: 'Doctor not found' })
  @ApiResponse({ status: 429, description: 'Rate limit exceeded' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.doctorService.remove(id);
  }
}
