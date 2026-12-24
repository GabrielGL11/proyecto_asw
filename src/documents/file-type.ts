/** Tipo real según los primeros bytes: no se confía en la extensión ni en el navegador. */
export function detectFileType(data: Buffer): string | null {
  if (data.subarray(0, 5).toString() === '%PDF-') return 'application/pdf';
  if (data.subarray(0, 4).toString('hex') === '89504e47') return 'image/png';
  if (data.subarray(0, 3).toString('hex') === 'ffd8ff') return 'image/jpeg';
  return null;
}
