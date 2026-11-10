import { ClinicService } from '@/clinic/clinic.service.js';
import { DoctorService } from '@/doctor/doctor.service.js';
import { PatientService } from '@/patient/patient.service.js';
import { ReceptionService } from '@/reception/reception.service.js';
import { Injectable } from '@nestjs/common';

@Injectable()
export class DashboardService {

constructor(
    private readonly clinicService: ClinicService,
    private readonly doctorService: DoctorService,
    private readonly receptionService: ReceptionService,
    private readonly patientService: PatientService,
  ) {}

async getDashboardStats() {
    const [
      clinics,
      doctors,
      receptionists,
      patients,
    ] = await Promise.all([
      this.clinicService.countClinics(),
      this.doctorService.countDoctors(),
      this.receptionService.countReceptionists(),
      this.patientService.countPatients(),
    ]);

    return {
      clinics,
      doctors,
      receptionists,
      patients,
    };
  }
}

