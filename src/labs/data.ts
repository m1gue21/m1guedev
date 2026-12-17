/**
 * Datos de los 10 laboratorios de https://github.com/m1gue21/labs
 *
 * Las salidas de terminal son reales:
 *  - Labs 02–05 (Node): capturadas ejecutando los servidores del repo contra 127.0.0.1.
 *  - Labs 01, 07 y 08 (Python): tal como están registradas en el README de cada lab.
 * Se muestran literalmente (en español) también en la versión en inglés del sitio.
 *
 * Este archivo es idéntico en el portafolio y en la landing de FreeAgents.
 */

export type Lang = 'es' | 'en';
export type T = Record<Lang, string>;
export type TList = Record<Lang, string[]>;

export interface Run {
  /** Comando tal como se escribe en la terminal */
  cmd: string;
  /** Salida literal, línea por línea */
  out: string[];
}

export interface Mode {
  id: string;
  label: T;
  tone: 'danger' | 'ok' | 'info';
  runs: Run[];
}

export interface Step {
  time?: string;
  title: T;
  detail?: T;
  who?: T;
}

export interface Lab {
  n: string;
  slug: string;
  kind: 'tech' | 'business';
  icon: string;
  title: T;
  summary: T;
  problem: T;
  impact: T;
  fix: TList;
  /** De dónde sale la evidencia mostrada */
  source: 'captured' | 'readme' | 'guide';
  runtime: string;
  tests?: { names: string[]; pass: number };
  modes?: Mode[];
  code?: { lang: string; file: string; before: string; after: string };
  sandbox?: 'idor' | 'login';
  steps?: { title: T; items: Step[] };
  extra?: { title: T; items: TList };
}

export const REPO = 'https://github.com/m1gue21/labs';
export const repoUrl = (slug: string) => `${REPO}/tree/main/labs/${slug}`;

export const labs: Lab[] = [
  {
    n: '01',
    slug: '01-correo-dmarc',
    kind: 'tech',
    icon: 'mail',
    title: { es: 'Correo suplantado: SPF, DKIM y DMARC', en: 'Spoofed email: SPF, DKIM and DMARC' },
    summary: {
      es: 'Sin estos registros, cualquiera puede enviar correos que parecen venir de tu empresa.',
      en: 'Without these records, anyone can send emails that look like they come from your company.',
    },
    problem: {
      es: 'Una pastelería ficticia publica un SPF que no restringe a nadie (?all), no tiene DKIM ni DMARC. El revisor lee la zona DNS de ejemplo y marca el dominio como suplantable.',
      en: 'A fictional bakery publishes an SPF record that restricts no one (?all) and has no DKIM or DMARC. The checker reads the sample DNS zone and flags the domain as spoofable.',
    },
    impact: {
      es: 'Un cliente puede recibir un correo falso “de la pastelería” pidiendo un pago a otra cuenta. La confianza en la marca se pierde y el negocio rara vez se entera.',
      en: 'A customer can receive a fake email “from the bakery” asking for a payment to another account. Trust in the brand is lost and the business rarely finds out.',
    },
    fix: {
      es: [
        'SPF con -all y solo los servidores que de verdad envían.',
        'Clave DKIM del proveedor de correo publicada.',
        'DMARC con p=quarantine (luego reject) y una dirección rua para recibir informes.',
        'Probar antes de endurecer, para no bloquear tu propio correo.',
      ],
      en: [
        'SPF with -all and only the servers that actually send.',
        'Publish the email provider’s DKIM key.',
        'DMARC with p=quarantine (then reject) and an rua address to receive reports.',
        'Test before tightening, so you don’t block your own email.',
      ],
    },
    source: 'readme',
    runtime: 'Python · unittest',
    modes: [
      {
        id: 'vuln',
        label: { es: 'Zona vulnerable', en: 'Vulnerable zone' },
        tone: 'danger',
        runs: [
          { cmd: 'cat zonas/vulnerable.txt', out: ['pasteleria-dona-rosa.example TXT "v=spf1 include:_spf.google.com ?all"'] },
          {
            cmd: 'python3 check_dominio.py zonas/vulnerable.txt',
            out: [
              '[Alta] SPF: El SPF permite o no restringe a nadie (+all / ?all).',
              '[Alta] DMARC: No hay DMARC: nada le dice al receptor qué hacer con correos falsos del dominio.',
              '[Media] DKIM: No se encontró ninguna clave DKIM en los selectores comunes.',
              'Resultado: SE PUEDE SUPLANTAR el correo de este dominio',
            ],
          },
        ],
      },
      {
        id: 'fixed',
        label: { es: 'Zona corregida', en: 'Fixed zone' },
        tone: 'ok',
        runs: [
          {
            cmd: 'cat zonas/corregida.txt',
            out: [
              'pasteleria-dona-rosa.example TXT "v=spf1 include:_spf.google.com -all"',
              'google._domainkey.pasteleria-dona-rosa.example TXT "v=DKIM1; k=rsa; p=CLAVE_PUBLICA_DE_EJEMPLO"',
              '_dmarc.pasteleria-dona-rosa.example TXT "v=DMARC1; p=quarantine; rua=mailto:dmarc@pasteleria-dona-rosa.example"',
            ],
          },
          { cmd: 'python3 check_dominio.py zonas/corregida.txt', out: ['Sin hallazgos.', 'Resultado: Protegido contra suplantación simple'] },
        ],
      },
    ],
    code: {
      lang: 'dns',
      file: 'zonas/*.txt',
      before: 'pasteleria-dona-rosa.example  TXT "v=spf1 include:_spf.google.com ?all"\n# sin DKIM\n# sin DMARC',
      after:
        'pasteleria-dona-rosa.example  TXT "v=spf1 include:_spf.google.com -all"\ngoogle._domainkey...           TXT "v=DKIM1; k=rsa; p=..."\n_dmarc...                      TXT "v=DMARC1; p=quarantine; rua=mailto:dmarc@..."',
    },
  },
  {
    n: '02',
    slug: '02-servidor-cabeceras',
    kind: 'tech',
    icon: 'dns',
    title: { es: 'Servidor mal configurado', en: 'Misconfigured server' },
    summary: {
      es: 'Un sitio que anuncia sus versiones, no envía cabeceras de seguridad y deja un .env y un respaldo accesibles.',
      en: 'A site that advertises its versions, sends no security headers and leaves a .env file and a backup reachable.',
    },
    problem: {
      es: 'El servidor de laboratorio responde con X-Powered-By y Server, omite las seis cabeceras de seguridad y sirve /.env y /respaldo.sql a cualquiera que conozca la ruta.',
      en: 'The lab server responds with X-Powered-By and Server, omits the six security headers and serves /.env and /respaldo.sql to anyone who knows the path.',
    },
    impact: {
      es: 'Un .env o un respaldo accesible entrega contraseñas y datos de clientes. Las versiones visibles le dicen a un atacante qué fallos conocidos probar.',
      en: 'A reachable .env or backup hands out passwords and customer data. Visible versions tell an attacker which known flaws to try.',
    },
    fix: {
      es: [
        'Bloquear archivos ocultos y extensiones de respaldo (.env, .sql, .bak, .zip, .old, .log).',
        'Enviar las seis cabeceras de seguridad.',
        'Dejar de anunciar versiones.',
        'Sacar respaldos y claves de la carpeta pública y rotar cualquier clave expuesta.',
      ],
      en: [
        'Block hidden files and backup extensions (.env, .sql, .bak, .zip, .old, .log).',
        'Send the six security headers.',
        'Stop advertising versions.',
        'Move backups and keys out of the public folder and rotate any exposed key.',
      ],
    },
    source: 'captured',
    runtime: 'Node · node --test',
    tests: {
      pass: 3,
      names: [
        'la versión vulnerable tiene hallazgos altos y medios',
        'la versión corregida no tiene hallazgos',
        'la herramienta rechaza hosts que no son locales',
      ],
    },
    modes: [
      {
        id: 'vuln',
        label: { es: 'Versión vulnerable', en: 'Vulnerable version' },
        tone: 'danger',
        runs: [
          {
            cmd: 'curl -i http://127.0.0.1:8081/.env',
            out: [
              'HTTP/1.1 200 OK',
              'Content-Type: text/plain; charset=utf-8',
              'X-Powered-By: PHP/5.6.40',
              'Server: Apache/2.2.15 (CentOS)',
              '',
              'DB_PASSWORD=ejemplo-no-real',
              'API_KEY=clave-de-ejemplo',
            ],
          },
          {
            cmd: 'node revisar.js http://127.0.0.1:8081',
            out: [
              '[Media] Falta la cabecera strict-transport-security',
              '[Media] Falta la cabecera content-security-policy',
              '[Media] Falta la cabecera x-content-type-options',
              '[Media] Falta la cabecera x-frame-options',
              '[Media] Falta la cabecera referrer-policy',
              '[Media] Falta la cabecera permissions-policy',
              '[Baja] Anuncia la versión del software (x-powered-by: PHP/5.6.40)',
              '[Baja] Anuncia la versión del software (server: Apache/2.2.15 (CentOS))',
              '[Alta] Archivo sensible accesible: /.env',
              '[Alta] Archivo sensible accesible: /respaldo.sql',
            ],
          },
        ],
      },
      {
        id: 'fixed',
        label: { es: 'Versión corregida', en: 'Fixed version' },
        tone: 'ok',
        runs: [
          { cmd: 'curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:8082/.env', out: ['404'] },
          { cmd: 'node revisar.js http://127.0.0.1:8082', out: ['Sin hallazgos.'] },
        ],
      },
    ],
    code: {
      lang: 'js',
      file: 'servidor.js',
      before:
        '// Anuncia versiones y sirve lo que no debería\nconst comunes = { "X-Powered-By": "PHP/5.6.40", Server: "Apache/2.2.15 (CentOS)" };\nif (ARCHIVOS_EXPUESTOS[ruta]) {\n  res.writeHead(200, { ...comunes });\n  return res.end(ARCHIVOS_EXPUESTOS[ruta]);\n}',
      after:
        'const BLOQUEADOS = [/^\\/\\./, /\\.(sql|bak|zip|env|old|log)$/i];\n\nif (BLOQUEADOS.some((r) => r.test(ruta))) {\n  res.writeHead(404, CABECERAS_SEGURAS); // HSTS, CSP, nosniff, XFO...\n  return res.end("No encontrado");\n}',
    },
  },
  {
    n: '03',
    slug: '03-idor-api',
    kind: 'tech',
    icon: 'api',
    title: { es: 'Acceso a datos de otro usuario en una API (IDOR)', en: 'Accessing another user’s data in an API (IDOR)' },
    summary: {
      es: 'La API verifica que iniciaste sesión, pero no que la factura sea tuya: cambiar el número en la URL entrega la de otro cliente.',
      en: 'The API checks that you are logged in, but not that the invoice is yours: changing the number in the URL returns another customer’s.',
    },
    problem: {
      es: 'Ana inicia sesión y pide /api/facturas/2, que es de Beto. La versión vulnerable solo comprueba el token, así que se la entrega.',
      en: 'Ana logs in and requests /api/facturas/2, which belongs to Beto. The vulnerable version only checks the token, so it returns it.',
    },
    impact: {
      es: 'Cualquier cliente con cuenta puede leer los datos de los demás. Es el tipo de fallo que activa obligaciones de protección de datos personales.',
      en: 'Any customer with an account can read everyone else’s data. It is the kind of flaw that triggers personal data protection obligations.',
    },
    fix: {
      es: [
        'Comprobar en el servidor, en cada petición, que el recurso pertenece a quien lo pide.',
        'Responder 403 si no le pertenece.',
        'No confiar en que el número de la URL sea “difícil de adivinar”.',
      ],
      en: [
        'Check on the server, on every request, that the resource belongs to the requester.',
        'Respond 403 if it does not.',
        'Never rely on the URL number being “hard to guess”.',
      ],
    },
    source: 'captured',
    runtime: 'Node · node --test',
    tests: {
      pass: 5,
      names: [
        'sin sesión ninguna versión responde 401',
        'cada usuario ve su propia factura en ambas versiones',
        'HALLAZGO: en la versión vulnerable Ana puede leer la factura de Beto',
        'CORRECCIÓN: en la versión corregida Ana recibe 403 con la factura de Beto',
        'el listado solo trae facturas propias',
      ],
    },
    sandbox: 'idor',
    modes: [
      {
        id: 'vuln',
        label: { es: 'Versión vulnerable', en: 'Vulnerable version' },
        tone: 'danger',
        runs: [
          {
            cmd: 'curl -H "Authorization: Bearer token-ana" http://127.0.0.1:8083/api/facturas/2',
            out: ['{"id":2,"dueno":"beto","cliente":"Beto (ficticio)","total":132000} [HTTP 200]'],
          },
        ],
      },
      {
        id: 'fixed',
        label: { es: 'Versión corregida', en: 'Fixed version' },
        tone: 'ok',
        runs: [
          {
            cmd: 'curl -H "Authorization: Bearer token-ana" http://127.0.0.1:8084/api/facturas/2',
            out: ['{"error":"No tienes acceso a este recurso"} [HTTP 403]'],
          },
          {
            cmd: 'curl -H "Authorization: Bearer token-ana" http://127.0.0.1:8084/api/facturas/1',
            out: ['{"id":1,"dueno":"ana","cliente":"Ana (ficticia)","total":85000} [HTTP 200]'],
          },
        ],
      },
    ],
    code: {
      lang: 'js',
      file: 'api.js',
      before:
        'const factura = FACTURAS.find((f) => f.id === Number(m[1]));\nif (!factura) return responder(res, 404, { error: "No existe" });\n\nreturn responder(res, 200, factura); // cualquiera con sesión',
      after:
        'const factura = FACTURAS.find((f) => f.id === Number(m[1]));\nif (!factura) return responder(res, 404, { error: "No existe" });\n\nif (factura.dueno !== usuario) {\n  return responder(res, 403, { error: "No tienes acceso a este recurso" });\n}\nreturn responder(res, 200, factura);',
    },
  },
  {
    n: '04',
    slug: '04-login-2fa',
    kind: 'tech',
    icon: 'key',
    title: { es: 'Inicio de sesión débil y doble factor', en: 'Weak login and two-factor authentication' },
    summary: {
      es: 'Sin límite de intentos ni segundo factor, una contraseña débil o filtrada basta para entrar.',
      en: 'With no attempt limit and no second factor, a weak or leaked password is enough to get in.',
    },
    problem: {
      es: 'El login de laboratorio acepta intentos ilimitados y, con la contraseña correcta, deja entrar sin pedir nada más.',
      en: 'The lab login accepts unlimited attempts and, with the right password, lets you in without asking for anything else.',
    },
    impact: {
      es: 'Las contraseñas filtradas o repetidas son la puerta más común. Sin límite ni segundo factor, una contraseña débil basta para entrar a la cuenta de administración.',
      en: 'Leaked or reused passwords are the most common way in. Without a limit or a second factor, a weak password is enough to take over the admin account.',
    },
    fix: {
      es: [
        'Límite de intentos por origen, con bloqueo temporal (429).',
        'Segundo factor (TOTP) para cuentas con privilegios.',
        'Mismo mensaje de error para usuario inexistente y contraseña incorrecta.',
        'Contraseñas guardadas con un hash lento (scrypt).',
      ],
      en: [
        'Per-origin attempt limit with a temporary lockout (429).',
        'Second factor (TOTP) for privileged accounts.',
        'Same error message for unknown user and wrong password.',
        'Passwords stored with a slow hash (scrypt).',
      ],
    },
    source: 'captured',
    runtime: 'Node · node --test',
    tests: {
      pass: 5,
      names: [
        'TOTP coincide con el vector de prueba del RFC 6238 (SHA-1, 8 dígitos, t=59)',
        'HALLAZGO: la versión vulnerable acepta intentos sin límite',
        'CORRECCIÓN: la versión corregida bloquea tras varios intentos fallidos',
        'CORRECCIÓN: la contraseña correcta sola ya no basta, hace falta el segundo factor',
        'verificarTotp rechaza códigos viejos',
      ],
    },
    sandbox: 'login',
    modes: [
      {
        id: 'vuln',
        label: { es: 'Versión vulnerable', en: 'Vulnerable version' },
        tone: 'danger',
        runs: [
          {
            cmd: 'for i in $(seq 1 7); do curl -X POST -d \'{"clave":"intento\'$i\'"}\' http://127.0.0.1:8085/login; done',
            out: Array(7).fill('{"error":"Credenciales no válidas"} [401]'),
          },
          { cmd: 'curl -X POST -d \'{"clave":"verano2024"}\' http://127.0.0.1:8085/login', out: ['{"ok":true} [200]'] },
        ],
      },
      {
        id: 'fixed',
        label: { es: 'Versión corregida', en: 'Fixed version' },
        tone: 'ok',
        runs: [
          {
            cmd: 'curl -X POST -d \'{"clave":"verano2024"}\' http://127.0.0.1:8086/login   # sin código',
            out: ['{"error":"Credenciales no válidas"} [401]'],
          },
          {
            cmd: 'for i in $(seq 1 7); do curl -X POST -d \'{"clave":"intento\'$i\'"}\' http://127.0.0.1:8086/login; done',
            out: [
              ...Array(4).fill('{"error":"Credenciales no válidas"} [401]'),
              ...Array(3).fill('{"error":"Demasiados intentos. Intenta más tarde."} [429]'),
            ],
          },
        ],
      },
    ],
    code: {
      lang: 'js',
      file: 'login.js',
      before: 'if (!claveOk) return enviar(401, { error: "Credenciales no válidas" });\nenviar(200, { ok: true }); // la contraseña sola basta',
      after:
        'if (bloqueado(ip)) return enviar(429, { error: "Demasiados intentos..." });\nif (!claveOk) { falla(ip); return enviar(401, ...); }\nif (!verificarTotp(SECRETO_TOTP, datos.codigo, ahora())) {\n  falla(ip);\n  return enviar(401, { error: "Credenciales no válidas" });\n}\nenviar(200, { ok: true });',
    },
  },
  {
    n: '05',
    slug: '05-subida-archivos',
    kind: 'tech',
    icon: 'upload_file',
    title: { es: 'Subida de archivos insegura', en: 'Insecure file upload' },
    summary: {
      es: 'Un formulario que acepta cualquier archivo y nombre permite alojar páginas en tu sitio y escribir fuera de la carpeta de subidas.',
      en: 'A form that accepts any file and name lets someone host pages on your site and write outside the uploads folder.',
    },
    problem: {
      es: 'La versión vulnerable usa el nombre que manda el usuario: acepta hola.html y lo sirve como página del sitio, y acepta ../fuera.txt, que termina fuera de la carpeta.',
      en: 'The vulnerable version uses the name the user sends: it accepts hola.html and serves it as a page of the site, and accepts ../fuera.txt, which ends up outside the folder.',
    },
    impact: {
      es: 'Permite alojar contenido en tu dominio (por ejemplo, falsas páginas de pago) o dejar archivos donde no deben. En WordPress, un plugin con este fallo es una vía común de ataque.',
      en: 'It lets someone host content on your domain (fake payment pages, for example) or drop files where they don’t belong. In WordPress, a plugin with this flaw is a common way in.',
    },
    fix: {
      es: [
        'Lista de extensiones permitidas, comprobando los primeros bytes y no solo el nombre.',
        'Nombre generado por el servidor; nunca el del usuario.',
        'Límite de tamaño.',
        'Servir con X-Content-Type-Options: nosniff, mejor desde otro dominio.',
      ],
      en: [
        'Allow-list of extensions, checking the first bytes and not just the name.',
        'Server-generated file name; never the user’s.',
        'Size limit.',
        'Serve with X-Content-Type-Options: nosniff, ideally from another domain.',
      ],
    },
    source: 'captured',
    runtime: 'Node · node --test',
    tests: {
      pass: 4,
      names: [
        'HALLAZGO: la versión vulnerable acepta un .html y lo sirve como página del propio sitio',
        'HALLAZGO: la versión vulnerable permite escribir fuera de la carpeta de subidas',
        'CORRECCIÓN: la versión corregida rechaza .html, nombres con ../ y contenido que no coincide',
        'CORRECCIÓN: una imagen válida se guarda con nombre aleatorio y se sirve con nosniff',
      ],
    },
    modes: [
      {
        id: 'vuln',
        label: { es: 'Versión vulnerable', en: 'Vulnerable version' },
        tone: 'danger',
        runs: [
          { cmd: 'curl -X POST -H "X-Nombre-Archivo: hola.html" --data "<h1>hola</h1>" http://127.0.0.1:8087/subir', out: ['Guardado como hola.html [201]'] },
          { cmd: 'curl -I http://127.0.0.1:8087/archivos/hola.html', out: ['HTTP/1.1 200 OK', 'Content-Type: text/html'] },
          { cmd: 'curl -X POST -H "X-Nombre-Archivo: ../fuera.txt" --data "texto" http://127.0.0.1:8087/subir', out: ['Guardado como ../fuera.txt [201]'] },
          { cmd: 'ls', out: ['archivos-corregido', 'archivos-vulnerable', 'fuera.txt'] },
        ],
      },
      {
        id: 'fixed',
        label: { es: 'Versión corregida', en: 'Fixed version' },
        tone: 'ok',
        runs: [
          { cmd: 'curl -X POST -H "X-Nombre-Archivo: hola.html" --data "<h1>hola</h1>" http://127.0.0.1:8088/subir', out: ['Tipo de archivo no permitido [415]'] },
          { cmd: 'curl -X POST -H "X-Nombre-Archivo: foto.png" --data "no-soy-png" http://127.0.0.1:8088/subir', out: ['El contenido no coincide con el tipo [415]'] },
          { cmd: 'curl -X POST -H "X-Nombre-Archivo: ../foto.png" --data-binary @png-real http://127.0.0.1:8088/subir', out: ['Guardado como 9095cadd-7213-4cb3-b00f-3151d5172d07.png [201]'] },
        ],
      },
    ],
    code: {
      lang: 'js',
      file: 'subida.js',
      before: '// Se usa el nombre tal cual, con cualquier extensión\nconst destino = path.join(carpeta, nombreOriginal);\nfs.writeFileSync(destino, cuerpo);',
      after:
        'const ext = path.extname(nombreOriginal).toLowerCase();\nif (!PERMITIDOS[ext]) return enviar(415, "Tipo de archivo no permitido");\nif (!PERMITIDOS[ext](cuerpo)) return enviar(415, "El contenido no coincide con el tipo");\nconst nombre = crypto.randomUUID() + ext; // el del usuario nunca se usa\nfs.writeFileSync(path.join(carpeta, nombre), cuerpo, { flag: "wx" });',
    },
  },
  {
    n: '06',
    slug: '06-wordpress-hackeado',
    kind: 'business',
    icon: 'security',
    title: { es: 'Cómo detectar un sitio web comprometido', en: 'How to spot a compromised website' },
    summary: {
      es: 'Las señales de un sitio hackeado, con WordPress como ejemplo, y qué hacer en orden durante la primera respuesta.',
      en: 'The signs of a hacked site, using WordPress as the example, and what to do, in order, during the first response.',
    },
    problem: {
      es: 'Un sitio comprometido suele dar señales antes de que alguien se queje. El lab incluye una herramienta que solo lee: marca archivos PHP donde no deben estar y código que oculta lo que hace.',
      en: 'A compromised site usually shows signs before anyone complains. The lab includes a read-only tool that flags PHP files where they shouldn’t be and code that hides what it does.',
    },
    impact: {
      es: 'Un sitio comprometido pierde clientes, aparece como peligroso en Google y puede exponer datos. La limpieza sin un respaldo es lenta y cara.',
      en: 'A compromised site loses customers, gets flagged as dangerous by Google and can expose data. Cleaning up without a backup is slow and expensive.',
    },
    fix: {
      es: [
        'Actualizar núcleo, temas y plugins; eliminar los que no se usan.',
        'Cambiar todas las contraseñas y activar doble factor.',
        'Restaurar desde un respaldo anterior al problema.',
        'Revisar usuarios administradores y archivos nuevos.',
      ],
      en: [
        'Update core, themes and plugins; remove unused ones.',
        'Change every password and enable two-factor authentication.',
        'Restore from a backup taken before the problem.',
        'Review admin users and new files.',
      ],
    },
    source: 'guide',
    runtime: 'Python · unittest + Docker',
    extra: {
      title: { es: 'Señales de un sitio comprometido', en: 'Signs of a compromised site' },
      items: {
        es: [
          'Archivos .php dentro de wp-content/uploads.',
          'Usuarios administradores que nadie creó.',
          'Plugins o temas que no instalaste.',
          'Redirecciones o publicidad rara, a veces solo para visitantes que vienen de Google.',
          'Avisos del hosting por envíos masivos de correo o uso inusual.',
        ],
        en: [
          '.php files inside wp-content/uploads.',
          'Admin users nobody created.',
          'Plugins or themes you didn’t install.',
          'Redirects or odd ads, sometimes only for visitors coming from Google.',
          'Hosting alerts about mass email sending or unusual usage.',
        ],
      },
    },
    steps: {
      title: { es: 'Respuesta, en orden', en: 'Response, in order' },
      items: [
        { title: { es: 'Avisar a quien administra el sitio y al hosting', en: 'Notify the site admin and the hosting provider' }, detail: { es: 'No borrar nada todavía.', en: 'Don’t delete anything yet.' } },
        { title: { es: 'Copiar el estado actual y poner el sitio en mantenimiento', en: 'Copy the current state and put the site in maintenance' }, detail: { es: 'La copia sirve para investigar.', en: 'The copy is for investigation.' } },
        { title: { es: 'Restaurar desde un respaldo anterior al problema', en: 'Restore from a backup taken before the problem' }, detail: { es: 'Ver lab 07.', en: 'See lab 07.' } },
        { title: { es: 'Cambiar todas las contraseñas y activar doble factor', en: 'Change every password and enable 2FA' }, detail: { es: 'WordPress, base de datos, hosting y FTP. Ver lab 09.', en: 'WordPress, database, hosting and FTP. See lab 09.' } },
        { title: { es: 'Actualizar núcleo, temas y plugins', en: 'Update core, themes and plugins' }, detail: { es: 'Y eliminar los que no se usan.', en: 'And remove the unused ones.' } },
        { title: { es: 'Revisar administradores y archivos nuevos', en: 'Review admins and new files' }, detail: { es: 'Con la herramienta del lab.', en: 'With the lab’s tool.' } },
        { title: { es: 'Escribir lo que pasó y cómo se evita', en: 'Write down what happened and how to prevent it' }, detail: { es: 'Ver lab 10.', en: 'See lab 10.' } },
      ],
    },
  },
  {
    n: '07',
    slug: '07-respaldos',
    kind: 'business',
    icon: 'backup',
    title: { es: 'Pérdida de datos y respaldos', en: 'Data loss and backups' },
    summary: {
      es: 'Un simulacro con datos ficticios: 60 de 200 archivos se borran o se dañan, con y sin respaldo.',
      en: 'A drill with fictional data: 60 of 200 files are deleted or corrupted, with and without a backup.',
    },
    problem: {
      es: 'En una carpeta temporal con archivos de ejemplo, el “incidente” borra 30 archivos y daña otros 30. Luego se restaura desde un respaldo con sumas de verificación.',
      en: 'In a temporary folder with sample files, the “incident” deletes 30 files and corrupts 30 more. Then everything is restored from a checksummed backup.',
    },
    impact: {
      es: 'Sin respaldo probado, un fallo o un ataque significa días sin operar y datos perdidos. Un respaldo que nunca se restauró es solo una esperanza.',
      en: 'Without a tested backup, a failure or an attack means days of downtime and lost data. A backup that was never restored is just a hope.',
    },
    fix: {
      es: [
        '3 copias de los datos.',
        '2 tipos de almacenamiento distintos.',
        '1 copia fuera del lugar y desconectada de la red.',
        'Probar la restauración y comprobar con sumas de verificación que lo restaurado es idéntico.',
      ],
      en: [
        '3 copies of the data.',
        '2 different types of storage.',
        '1 off-site copy, disconnected from the network.',
        'Test restores and verify with checksums that the restored data is identical.',
      ],
    },
    source: 'readme',
    runtime: 'Python · unittest',
    modes: [
      {
        id: 'run',
        label: { es: 'Simulacro', en: 'Drill' },
        tone: 'info',
        runs: [
          {
            cmd: 'python3 simulacro_respaldo.py',
            out: [
              'Respaldo creado: 200 archivos con suma de verificación.',
              'INCIDENTE: 60 archivos afectados (30 borrados, 30 dañados).',
              'Sin respaldo, esos datos no se pueden recuperar.',
              'Restauración desde el respaldo en 0.02 s: 0 perdidos, 0 dañados.',
              'Resultado: RECUPERADO POR COMPLETO',
            ],
          },
        ],
      },
    ],
  },
  {
    n: '08',
    slug: '08-phishing-anatomia',
    kind: 'business',
    icon: 'phishing',
    title: { es: 'Anatomía de un correo de phishing', en: 'Anatomy of a phishing email' },
    summary: {
      es: 'Un analizador que revisa un correo guardado y marca remitente distinto, verificación fallida, enlaces engañosos y urgencia.',
      en: 'An analyzer that reviews a saved email and flags a mismatched sender, failed authentication, deceptive links and urgency.',
    },
    problem: {
      es: 'Un correo con marcas ficticias que imita a un banco. El analizador solo lee el archivo .eml: no abre enlaces ni descarga nada.',
      en: 'An email with fictional brands that imitates a bank. The analyzer only reads the .eml file: it opens no links and downloads nothing.',
    },
    impact: {
      es: 'Un solo clic puede entregar una cuenta de correo o de banco. En el estudio de Kaspersky sobre pymes colombianas, el 25 % reportó incidentes de phishing.',
      en: 'A single click can hand over an email or bank account. In Kaspersky’s study of Colombian SMBs, 25% reported phishing incidents.',
    },
    fix: {
      es: [
        'Urgencia o amenaza (“tu cuenta será suspendida”).',
        'Remitente y dirección de respuesta de dominios distintos.',
        'El enlace dice una cosa y lleva a otra.',
        'Falla la verificación del correo (SPF, DKIM, DMARC).',
        'Pide contraseñas, códigos o pagos por correo.',
        'Algo no cuadra con cómo te escribe normalmente esa empresa.',
      ],
      en: [
        'Urgency or threats (“your account will be suspended”).',
        'Sender and reply-to addresses on different domains.',
        'The link says one thing and goes somewhere else.',
        'Email authentication fails (SPF, DKIM, DMARC).',
        'It asks for passwords, codes or payments by email.',
        'Something is off compared to how that company usually writes.',
      ],
    },
    source: 'readme',
    runtime: 'Python · unittest',
    modes: [
      {
        id: 'vuln',
        label: { es: 'Correo sospechoso', en: 'Suspicious email' },
        tone: 'danger',
        runs: [
          {
            cmd: 'python3 analizar_correo.py correos/sospechoso.eml',
            out: [
              '[Alta] Las respuestas van a otro dominio (banco-ejemplo-seguridad.example) distinto al remitente (banco-ejemplo.example)',
              '[Alta] Falló la verificación SPF',
              '[Alta] Falló la verificación DMARC',
              '[Alta] El enlace dice «www.banco-ejemplo.example/verificar» pero lleva a acceso-seguro.banco-ejemplo-seguridad.example',
              '[Media] Enlace sin HTTPS: http://acceso-seguro.banco-ejemplo-seguridad.example/entrar',
              '[Media] Crea urgencia o amenaza con suspender una cuenta',
              'Veredicto: MUY PROBABLE PHISHING: no hagas clic ni respondas',
            ],
          },
        ],
      },
      {
        id: 'fixed',
        label: { es: 'Correo legítimo', en: 'Legitimate email' },
        tone: 'ok',
        runs: [{ cmd: 'python3 analizar_correo.py correos/legitimo.eml', out: ['Sin señales automáticas'] }],
      },
    ],
    code: {
      lang: 'eml',
      file: 'correos/sospechoso.eml',
      before:
        'From: "Soporte Banco Ejemplo" <soporte@banco-ejemplo.example>\nReply-To: ayuda@banco-ejemplo-seguridad.example\nSubject: URGENTE: tu cuenta sera suspendida en 24 horas\nAuthentication-Results: ...; spf=fail; dkim=none; dmarc=fail',
      after:
        '<a href="http://acceso-seguro.banco-ejemplo-seguridad.example/entrar">\n  www.banco-ejemplo.example/verificar\n</a>',
    },
  },
  {
    n: '09',
    slug: '09-doble-factor-30min',
    kind: 'business',
    icon: 'phonelink_lock',
    title: { es: 'Doble factor en 30 minutos', en: 'Two-factor authentication in 30 minutes' },
    summary: {
      es: 'Una sesión guiada para activar el segundo factor en las cuentas que más importan: correo, banco, hosting y redes.',
      en: 'A guided session to enable a second factor on the accounts that matter most: email, bank, hosting and social media.',
    },
    problem: {
      es: 'La contraseña sola ya no basta. El objetivo es que todo el equipo tenga un segundo factor en sus cuentas clave en una sola sesión.',
      en: 'A password alone is no longer enough. The goal is for the whole team to have a second factor on their key accounts in a single session.',
    },
    impact: {
      es: 'Con doble factor, una contraseña filtrada deja de ser suficiente para entrar. Lo técnico detrás de los códigos está en el lab 04.',
      en: 'With 2FA, a leaked password is no longer enough to get in. The technical side of the codes is covered in lab 04.',
    },
    fix: {
      es: [
        'Mejor: llave física o passkey.',
        'Bien: app de autenticación (códigos de 6 dígitos).',
        'Mejor que nada: SMS, aunque se puede interceptar o clonar la SIM.',
      ],
      en: [
        'Best: hardware key or passkey.',
        'Good: authenticator app (6-digit codes).',
        'Better than nothing: SMS, though it can be intercepted or the SIM cloned.',
      ],
    },
    source: 'guide',
    runtime: 'Guía',
    steps: {
      title: { es: 'Plan de 30 minutos', en: '30-minute plan' },
      items: [
        { time: '00–05', title: { es: 'Explicar qué es', en: 'Explain what it is' }, detail: { es: 'La contraseña sola ya no basta: hace falta algo que tienes (el teléfono).', en: 'A password alone is not enough: you need something you have (your phone).' } },
        { time: '05–15', title: { es: 'Instalar la app y activar el correo', en: 'Install the app and protect email' }, detail: { es: 'Una app de autenticación en cada teléfono; primero el correo de la empresa.', en: 'An authenticator app on each phone; company email first.' } },
        { time: '15–25', title: { es: 'Activarlo en las demás cuentas', en: 'Enable it on the other accounts' }, detail: { es: 'Banco y pagos, hosting y dominio, redes y WhatsApp Business, herramientas internas.', en: 'Bank and payments, hosting and domain, social and WhatsApp Business, internal tools.' } },
        { time: '25–30', title: { es: 'Guardar códigos de recuperación', en: 'Store recovery codes' }, detail: { es: 'En un lugar seguro y offline, y definir quién recupera una cuenta si alguien pierde el teléfono.', en: 'Somewhere safe and offline, and decide who recovers an account if someone loses their phone.' } },
      ],
    },
    extra: {
      title: { es: 'Errores frecuentes', en: 'Common mistakes' },
      items: {
        es: [
          'Activarlo solo en una cuenta y olvidar las demás.',
          'No guardar los códigos de recuperación.',
          'Compartir una sola cuenta entre varias personas.',
          'Aprobar notificaciones que no pediste.',
        ],
        en: [
          'Enabling it on one account and forgetting the rest.',
          'Not saving the recovery codes.',
          'Sharing one account among several people.',
          'Approving prompts you didn’t request.',
        ],
      },
    },
  },
  {
    n: '10',
    slug: '10-plan-incidentes',
    kind: 'business',
    icon: 'assignment',
    title: { es: 'Plan de respuesta a incidentes en una página', en: 'One-page incident response plan' },
    summary: {
      es: 'Qué hacer en la primera hora si una cuenta o un sitio se ve comprometido, y quién lo hace.',
      en: 'What to do in the first hour if an account or a site is compromised, and who does it.',
    },
    problem: {
      es: 'Un incidente es cualquier hecho que ponga en riesgo datos, cuentas u operación: una cuenta que no reconoces, un sitio modificado, archivos que desaparecen o un correo falso en nombre de la empresa.',
      en: 'An incident is anything that puts data, accounts or operations at risk: an account you don’t recognize, a modified site, missing files or a fake email sent in the company’s name.',
    },
    impact: {
      es: 'Sin plan, la primera hora se pierde decidiendo qué hacer y quién lo hace. Con plan, se contiene antes de que el daño crezca.',
      en: 'Without a plan, the first hour is lost deciding what to do and who does it. With a plan, the incident is contained before the damage grows.',
    },
    fix: {
      es: [
        'Restaurar desde un respaldo limpio (lab 07).',
        'Corregir la causa: parche, contraseña o configuración.',
        'Reunión corta: qué pasó, qué falló, qué cambia.',
        'Si había datos personales, revisar con el abogado qué informar, incluida la SIC.',
        'Actualizar el plan.',
      ],
      en: [
        'Restore from a clean backup (lab 07).',
        'Fix the cause: patch, password or configuration.',
        'Short meeting: what happened, what failed, what changes.',
        'If personal data was involved, check with a lawyer what must be reported, including to the SIC.',
        'Update the plan.',
      ],
    },
    source: 'guide',
    runtime: 'Plantilla',
    steps: {
      title: { es: 'La primera hora, en orden', en: 'The first hour, in order' },
      items: [
        { time: '00–10', title: { es: 'Avisar a la persona responsable', en: 'Notify the person in charge' }, detail: { es: 'No borrar nada ni apagar equipos.', en: 'Don’t delete anything or shut machines down.' }, who: { es: 'Quien lo detecta', en: 'Whoever detects it' } },
        { time: '10–20', title: { es: 'Aislar', en: 'Isolate' }, detail: { es: 'Desconectar el equipo afectado de la red o suspender la cuenta.', en: 'Disconnect the affected device from the network or suspend the account.' }, who: { es: 'Responsable técnico', en: 'Technical lead' } },
        { time: '20–30', title: { es: 'Cambiar contraseñas', en: 'Change passwords' }, detail: { es: 'Desde un dispositivo limpio, y revisar el doble factor.', en: 'From a clean device, and review 2FA.' }, who: { es: 'Responsable técnico', en: 'Technical lead' } },
        { time: '30–45', title: { es: 'Anotar qué pasó', en: 'Write down what happened' }, detail: { es: 'Qué, a qué hora y qué se vio. Guardar capturas.', en: 'What, when and what was seen. Keep screenshots.' }, who: { es: 'Responsable', en: 'Incident lead' } },
        { time: '45–60', title: { es: 'Decidir a quién avisar', en: 'Decide who to notify' }, detail: { es: 'Clientes, banco u hosting.', en: 'Customers, bank or hosting.' }, who: { es: 'Dirección', en: 'Management' } },
      ],
    },
  },
];

export const getLab = (slug: string) => labs.find((l) => l.slug === slug);

export const ui = {
  es: {
    labs: 'Laboratorios',
    allLabs: 'Todos los laboratorios',
    back: 'Volver a los laboratorios',
    simulation: 'Simulación',
    simIntro: 'Reproduce la ejecución del laboratorio. Cambia entre versiones para comparar.',
    play: 'Reproducir',
    replay: 'Repetir',
    problem: 'Qué pasa',
    impact: 'Impacto para un negocio',
    fix: 'Cómo se corrige',
    signals: 'Señales para el equipo',
    code: 'Antes y después',
    before: 'Antes',
    after: 'Después',
    tests: 'Pruebas automáticas',
    testsPassing: (n: number) => `${n}/${n} pasan`,
    sandbox: 'Pruébalo tú',
    repo: 'Ver código y pruebas en GitHub',
    sourceCaptured: 'Salida real, capturada ejecutando el laboratorio en local (127.0.0.1).',
    sourceReadme: 'Salida real, tal como está registrada en el repositorio del laboratorio.',
    sourceGuide: 'Guía práctica. No hay pruebas automáticas: es material para el equipo del cliente.',
    rules: 'Entorno propio · datos ficticios · solo 127.0.0.1',
    tech: 'Técnico',
    business: 'Negocio',
    open: 'Ver laboratorio',
    prev: 'Anterior',
    next: 'Siguiente',
    cta: '¿Quieres esta revisión sobre tu sistema?',
    ctaText: 'Con autorización y alcance por escrito, reviso lo mismo en tu sitio o API real y entrego el informe con la corrección.',
    ctaBtn: 'Pedir revisión de seguridad',
    progress: (d: number, t: number) => `${d} de ${t} completados`,
    indexTitle: 'Laboratorios de seguridad',
    indexIntro: 'Diez demostraciones reproducibles de fallos comunes en negocios, con su corrección y pruebas automáticas. Todo en entornos propios, con datos ficticios.',
    who: 'Quién',
  },
  en: {
    labs: 'Labs',
    allLabs: 'All labs',
    back: 'Back to labs',
    simulation: 'Simulation',
    simIntro: 'Replays the lab run. Switch versions to compare.',
    play: 'Play',
    replay: 'Replay',
    problem: 'What happens',
    impact: 'Business impact',
    fix: 'How to fix it',
    signals: 'Signs for your team',
    code: 'Before and after',
    before: 'Before',
    after: 'After',
    tests: 'Automated tests',
    testsPassing: (n: number) => `${n}/${n} passing`,
    sandbox: 'Try it yourself',
    repo: 'View code and tests on GitHub',
    sourceCaptured: 'Real output, captured by running the lab locally (127.0.0.1). Shown verbatim in Spanish.',
    sourceReadme: 'Real output, as recorded in the lab’s repository. Shown verbatim in Spanish.',
    sourceGuide: 'Practical guide. No automated tests: it is material for the client’s team.',
    rules: 'Own environment · fictional data · 127.0.0.1 only',
    tech: 'Technical',
    business: 'Business',
    open: 'Open lab',
    prev: 'Previous',
    next: 'Next',
    cta: 'Want this review on your own system?',
    ctaText: 'With written authorization and scope, I review the same things on your real site or API and deliver a report with the fix.',
    ctaBtn: 'Request a security review',
    progress: (d: number, t: number) => `${d} of ${t} done`,
    indexTitle: 'Security labs',
    indexIntro: 'Ten reproducible demos of common business security flaws, with their fixes and automated tests. All in our own environments, with fictional data.',
    who: 'Who',
  },
};
