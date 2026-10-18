import { httpDoctorsApi } from '@/APIs/httpDoctorsApi';
import { mockDoctorsApi } from '@/APIs/mockDoctorsApi';
import type { DoctorsApi } from '@/APIs/doctorsApi';

const useMock = import.meta.env.VITE_USE_MOCK !== 'false';

/** Set VITE_USE_MOCK=false in .env to switch the whole app to the NestJS API. */
export const doctorsApi: DoctorsApi = useMock ? mockDoctorsApi : httpDoctorsApi;
