import { setSeederFactory } from 'typeorm-extension';
import { faker } from '@faker-js/faker';
import { MedicalEntity } from '../patient-medical/entities/medical.entity.js';

const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const medicalFactory = setSeederFactory(
  MedicalEntity,
  () => {
    const medical = new MedicalEntity();

    medical.blood_type = faker.helpers.arrayElement(bloodTypes);

    medical.allergies = faker.helpers.arrayElement([
      'Penicillin',
      'Peanuts',
      'Dust',
      'Pollen',
      null,
    ]);

    medical.medical_history = faker.helpers.arrayElement([
      'Appendix surgery in 2019',
      'Broken arm in 2015',
      'No major history',
      null,
    ]);

    medical.chronic_conditions = faker.helpers.arrayElement([
      'Asthma',
      'Diabetes',
      'High blood pressure',
      'None',
      null,
    ]);

    medical.current_medications = faker.helpers.arrayElement([
      'Ventolin inhaler',
      'Metformin',
      'Paracetamol when needed',
      'None',
      null,
    ]);

    medical.emergency_medical_notes = faker.helpers.arrayElement([
      'Contact emergency services if needed',
      'No special emergency notes',
      null,
    ]);

    return medical;
  },
);