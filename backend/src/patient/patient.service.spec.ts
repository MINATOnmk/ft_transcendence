import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { vi } from 'vitest';
import { PatientEntity } from './entities/patient.entity/patient.entity';
import { PatientService } from './patient.service';
import { CreatePatientDto } from './dto/create-patient.dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto/update-patient.dto';

describe('PatientService', () => {
  let service: PatientService;
  let repository: {
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    find: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };

  const createDto: CreatePatientDto = {
    firstName: 'Ada',
    lastName: 'Lovelace',
    phone: '0600000000',
    cin: 'AB123456',
    date_of_birth: '1815-12-10',
    gender: 'female',
    address: 'London',
    emergency_contact_phone: '0611111111',
  };

  beforeEach(async () => {
    repository = {
      create: vi.fn(),
      save: vi.fn(),
      find: vi.fn(),
      findOne: vi.fn(),
      delete: vi.fn(),
    };
    service = new PatientService(repository as unknown as Repository<PatientEntity>);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates a patient', async () => {
    const patient = { id: 1, ...createDto, date_of_birth: new Date(createDto.date_of_birth) };
    repository.create.mockReturnValue(patient);
    repository.save.mockResolvedValue(patient);

    const result = await service.create(createDto);

    expect(repository.create).toHaveBeenCalledWith({
      ...createDto,
      date_of_birth: new Date(createDto.date_of_birth),
    });
    expect(repository.save).toHaveBeenCalledWith(patient);
    expect(result.data).toBe(patient);
  });

  it('returns all patients', async () => {
    const patients = [{ id: 1, ...createDto }];
    repository.find.mockResolvedValue(patients);

    const result = await service.findAll();

    expect(repository.find).toHaveBeenCalledOnce();
    expect(result.data).toBe(patients);
  });

  it('returns one patient by id', async () => {
    const patient = { id: 1, ...createDto };
    repository.findOne.mockResolvedValue(patient);

    const result = await service.findOne('1');

    expect(repository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    expect(result.data).toBe(patient);
  });

  it('throws when a patient does not exist', async () => {
    repository.findOne.mockResolvedValue(null);

    await expect(service.findOne('99')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('updates a patient', async () => {
    const patient = { id: 1, ...createDto };
    const updateDto: UpdatePatientDto = { firstName: 'Grace' };
    repository.findOne.mockResolvedValue(patient);
    repository.save.mockResolvedValue(patient);

    const result = await service.update('1', updateDto);

    expect(patient.firstName).toBe('Grace');
    expect(repository.save).toHaveBeenCalledWith(patient);
    expect(result.data).toBe(patient);
  });

  it('removes a patient', async () => {
    repository.delete.mockResolvedValue({ affected: 1 });

    const result = await service.remove('1');

    expect(repository.delete).toHaveBeenCalledWith({ id: 1 });
    expect(result.success).toBe(true);
  });

  it('throws when removing a missing patient', async () => {
    repository.delete.mockResolvedValue({ affected: 0 });

    await expect(service.remove('99')).rejects.toBeInstanceOf(NotFoundException);
  });
});
