/**
 * La API valida con class-validator y responde en inglés
 * ("gpa must not be less than 0"). Aquí se traduce a mensajes claros en
 * español; lo que no se reconoce se muestra tal cual vino de la API.
 */
const EXACT: Record<string, string> = {
  'Forbidden resource': 'Tu rol no permite realizar esta acción.',
  Unauthorized: 'Debes iniciar sesión para continuar.',
  'Too Many Requests': 'Demasiadas solicitudes. Espera un momento e inténtalo de nuevo.',
  'ThrottlerException: Too Many Requests':
    'Demasiadas solicitudes. Espera un momento e inténtalo de nuevo.',
  'Internal server error': 'El servidor tuvo un problema. Inténtalo más tarde.',
};

const FIELD_LABELS: Record<string, string> = {
  studentId: 'El estudiante',
  scholarshipId: 'La beca',
  gpa: 'El promedio (GPA)',
  income: 'El ingreso familiar',
  comment: 'El comentario',
  status: 'El estado',
  email: 'El correo',
  password: 'La contraseña',
  page: 'La página',
  limit: 'El límite',
};

const RULES: Array<[RegExp, (match: RegExpMatchArray) => string]> = [
  [/^must not be less than (.+)$/, (m) => `no puede ser menor que ${m[1]}`],
  [/^must not be greater than (.+)$/, (m) => `no puede ser mayor que ${m[1]}`],
  [/^must be a number conforming to the specified constraints$/, () => 'debe ser un número válido'],
  [/^must be an integer number$/, () => 'debe ser un número entero'],
  [/^must be a string$/, () => 'debe ser texto'],
  [/^must be an email$/, () => 'debe tener un formato de correo válido'],
  [/^should not be empty$/, () => 'no puede estar vacío'],
  [/^must be longer than or equal to (\d+) characters$/, (m) => `debe tener al menos ${m[1]} caracteres`],
  [/^must be shorter than or equal to (\d+) characters$/, (m) => `debe tener como máximo ${m[1]} caracteres`],
  [/^must be one of the following values: (.+)$/, (m) => `debe ser uno de: ${m[1]}`],
];

export function translateMessage(raw: string): string {
  if (EXACT[raw]) return EXACT[raw];
  const parts = raw.match(/^(\w+) (.+)$/);
  if (!parts) return raw;
  const field = parts[1];
  const rest = parts[2];
  for (const [pattern, build] of RULES) {
    const found = rest.match(pattern);
    if (found) return `${FIELD_LABELS[field] ?? `El campo ${field}`} ${build(found)}.`;
  }
  const extra = raw.match(/^property (\w+) should not exist$/);
  if (extra) return `El campo "${extra[1]}" no está permitido.`;
  return raw;
}

export function translateMessages(messages: string[]): string[] {
  return Array.from(new Set(messages.map(translateMessage)));
}
