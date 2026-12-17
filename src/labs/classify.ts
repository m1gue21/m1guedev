/** Color de cada línea de salida según su contenido (se usa en el servidor y en el navegador). */
export type Tone = 'danger' | 'ok' | 'info';

export function lineClass(line: string, tone: Tone): string {
  if (/^\[Alta\]/.test(line)) return 'lx-danger';
  if (/^\[Media\]/.test(line)) return 'lx-warn';
  if (/^\[Baja\]/.test(line)) return 'lx-cyan';
  if (/SE PUEDE SUPLANTAR|MUY PROBABLE|^INCIDENTE|no se pueden recuperar|^(DB_PASSWORD|API_KEY)=/.test(line)) return 'lx-danger';
  if (/Sin hallazgos|Protegido|RECUPERADO|Sin señales|^404$|\[(HTTP )?(403|404|415|429)\]/.test(line)) return 'lx-ok';
  if (/\[(HTTP )?20[01]\]|^Guardado como|^fuera\.txt$/.test(line)) return tone === 'danger' ? 'lx-danger' : 'lx-ok';
  if (/^HTTP\/1\.1 200/.test(line)) return tone === 'danger' ? 'lx-danger' : 'lx-ok';
  if (/^[A-Z][\w-]+: /.test(line) || /^Respaldo creado|^Restauración/.test(line)) return 'lx-muted';
  return '';
}
