import { UserRole } from '../users/user-role.enum.js';

/** Un estudiante solo consulta lo suyo; revisor y admin consultan todo (undefined). */
export const ownerScope = (user: { id: number; role: UserRole }): number | undefined =>
  user.role === UserRole.STUDENT ? user.id : undefined;
