import { describe, expect, it } from 'vitest';
import { formatDate, roleLabel } from './format';

describe('format', () => {
  it('muestra la fecha sin retroceder un día', () => {
    expect(formatDate('2026-12-31')).toContain('31');
    expect(formatDate('2026-01-01')).toContain('2026');
  });

  it('traduce los roles', () => {
    expect(roleLabel('student')).toBe('Estudiante');
    expect(roleLabel('reviewer')).toBe('Revisor');
    expect(roleLabel(null)).toBe('');
  });
});
