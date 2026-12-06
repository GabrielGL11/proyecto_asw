export type Role = 'student' | 'reviewer' | 'admin';

export interface SessionUser {
  id: number;
  email: string;
  role: Role;
}

export interface LoginResponse {
  accessToken: string;
  user: SessionUser;
}

export interface PageMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Paginated<T> {
  items: T[];
  meta: PageMeta;
}

export interface Scholarship {
  id: number;
  name: string;
  description: string;
  amount: number | string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export type ApplicationStatus =
  | 'pendiente'
  | 'revision'
  | 'aprobada'
  | 'rechazada'
  | 'correccion';

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  'pendiente',
  'revision',
  'aprobada',
  'rechazada',
  'correccion',
];

export interface Application {
  id: number;
  gpa: number | string;
  income: number | string;
  comment?: string | null;
  status: ApplicationStatus;
  student?: { id: number; firstName: string; lastName: string };
  scholarship?: { id: number; name: string };
}

export interface CreateApplicationInput {
  studentId: number;
  scholarshipId: number;
  gpa: number;
  income: number;
  comment?: string;
}

export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  nationalId?: string;
  career?: string;
}
