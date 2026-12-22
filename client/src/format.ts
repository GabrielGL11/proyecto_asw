// Textos legibles para la interfaz.
export function formatDate(value: string): string {
  // Se fija la zona UTC para que la fecha no retroceda un día.
  return new Date(`${value.slice(0, 10)}T00:00:00Z`).toLocaleDateString('es-EC', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

const ROLE_LABELS: Record<string, string> = {
  student: 'Estudiante',
  reviewer: 'Revisor',
  admin: 'Administrador',
};

export const roleLabel = (role: string | null | undefined) =>
  role ? (ROLE_LABELS[role] ?? role) : '';
