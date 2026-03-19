/**
 * classroom_orchestrator.js
 * Fase 6: Automatización de Google Classroom
 *
 * Acciones:
 *   1. Crea los 4 cursos en Google Classroom.
 *   2. Matricula los alumnos según las matrículas del JSON.
 *   3. Publica un anuncio con la URL de la plataforma en cada curso.
 *
 * Primera ejecución: abre el navegador para autorización OAuth 2.0.
 * Ejecuciones siguientes: usa token.json de forma silenciosa.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import readline from 'node:readline';
import { google } from 'googleapis';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');

// ─── Configuración ────────────────────────────────────────────────────────────
const CREDENTIALS_PATH = path.join(ROOT, 'credentials.json');
const TOKEN_PATH        = path.join(ROOT, 'token.json');
const DATA_PATH         = path.join(ROOT, 'cursos-2026', '2026.json');
const HOSTING_URL       = 'https://plataforma-educativa-mvp.web.app';

// Scopes requeridos por la Classroom API
const SCOPES = [
  'https://www.googleapis.com/auth/classroom.courses',
  'https://www.googleapis.com/auth/classroom.rosters',
  'https://www.googleapis.com/auth/classroom.announcements',
];

// ─── Autenticación OAuth 2.0 ──────────────────────────────────────────────────
async function authorize() {
  const { installed } = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, 'utf-8'));
  const oAuth2Client = new google.auth.OAuth2(
    installed.client_id,
    installed.client_secret,
    installed.redirect_uris[0]
  );

  // Si ya tenemos token guardado, lo reutilizamos
  if (fs.existsSync(TOKEN_PATH)) {
    oAuth2Client.setCredentials(JSON.parse(fs.readFileSync(TOKEN_PATH, 'utf-8')));
    return oAuth2Client;
  }

  // Primera vez: flujo de autorización en navegador
  const authUrl = oAuth2Client.generateAuthUrl({ access_type: 'offline', scope: SCOPES });
  console.log('\n🔑 Abre esta URL en tu navegador para autorizar la app:\n');
  console.log('  ' + authUrl + '\n');

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const code = await new Promise(resolve =>
    rl.question('Pega aquí el código de autorización: ', answer => { rl.close(); resolve(answer.trim()); })
  );

  const { tokens } = await oAuth2Client.getToken(code);
  oAuth2Client.setCredentials(tokens);
  fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens));
  console.log('\n✅ Token guardado en token.json\n');
  return oAuth2Client;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function withRetry(fn, desc, retries = 3) {
  for (let i = 1; i <= retries; i++) {
    try { return await fn(); }
    catch (err) {
      const status = err?.response?.status;
      if (status === 409) { console.log(`  ⚠️  ${desc}: ya existe (409), continuando...`); return null; }
      if (i === retries) throw err;
      console.log(`  ↩  ${desc}: error ${status}, reintento ${i}/${retries}...`);
      await sleep(2000 * i);
    }
  }
}

// ─── Operaciones Classroom ────────────────────────────────────────────────────
async function crearCurso(classroom, curso, profesorEmail) {
  console.log(`\n  📚 Creando: "${curso.nombre}" (ID local: ${curso.id})...`);

  // Paso A: Crear curso.
  // IMPORTANTE: Para cuentas personales de Gmail, la API solo permite crearlos
  // como "PROVISIONED". El profesor debe entrar a la web y hacer clic en "Aceptar".
  const res = await withRetry(
    () => classroom.courses.create({
      requestBody: {
        name:        curso.nombre,
        description: curso.descripcion,
        room:        curso.aula,
        section:     curso.horario,
        ownerId:     'me', // Usamos 'me' para mayor robustez
        courseState: 'PROVISIONED',
      }
    }),
    `courses.create(${curso.nombre})`
  );

  if (!res) return null;
  const googleId = res.data.id;
  console.log(`     ✅ Creado (Estado: PROVISIONED). Google Course ID: ${googleId}`);
  console.log(`     👉 NOTA: Debes entrar a classroom.google.com y ACEPTAR la clase para activarla.`);
  return googleId;
}

async function matricularAlumno(classroom, googleCourseId, email) {
  return withRetry(
    () => classroom.courses.students.create({
      courseId:    googleCourseId,
      requestBody: { userId: email },
    }),
    `student(${email})`
  );
}

async function publicarAnuncio(classroom, googleCourseId, cursoNombre) {
  return withRetry(
    () => classroom.courses.announcements.create({
      courseId:    googleCourseId,
      requestBody: {
        // No se especifica 'state' — el valor por defecto es PUBLISHED
        text: `¡Bienvenidos a ${cursoNombre}! 🚀\n\nEl material de estudio está disponible en nuestra plataforma educativa:\n👉 ${HOSTING_URL}\n\n¡Espero verte por allí y mucho éxito en el curso!`,
      }
    }),
    `announcement(${googleCourseId})`
  );
}

// ─── Flujo Principal ──────────────────────────────────────────────────────────
async function main() {
  console.log('═══════════════════════════════════════════');
  console.log('  🎓 Classroom Orchestrator — Fase 6');
  console.log('═══════════════════════════════════════════\n');

  const auth = await authorize();
  const classroom = google.classroom({ version: 'v1', auth });
  const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));

  // Mapa de resultados: curso_id_local → google_course_id
  const courseMap = {};

  // ── Mapeo de cursos existentes ────────────────────────────────────────────
  console.log('━━━ Paso 0: Mapear cursos existentes ━━━');
  const existingRes = await classroom.courses.list();
  const existingCourses = existingRes.data.courses || [];
  
  for (const curso of data.cursos) {
    const match = existingCourses.find(c => c.name === curso.nombre);
    if (match) {
      console.log(`  🔗 Encontrado: "${curso.nombre}" -> Google ID: ${match.id} (Estado: ${match.courseState})`);
      courseMap[curso.id] = match.id;
    }
  }

  // ── Paso 1: Crear cursos faltantes ───────────────────────────────────────
  console.log('\n━━━ Paso 1: Crear cursos ━━━');
  for (const curso of data.cursos) {
    if (courseMap[curso.id]) continue; // Ya existe

    const profesor = data.profesores.find(p => p.id === curso.profesor_id);
    if (!profesor) { console.log(`  ❌ Profesor no encontrado para curso ${curso.id}`); continue; }
    const googleId = await crearCurso(classroom, curso, profesor.email);
    if (googleId) courseMap[curso.id] = googleId;
    await sleep(500); 
  }

  // ── Paso 2: Matricular alumnos ────────────────────────────────────────────
  // Nota: En cuentas personales de Gmail (@gmail.com), la API no permite matricular alumnos.
  // Los alumnos deben entrar con el código de curso manualmente.
  /*
  console.log('\n━━━ Paso 2: Matricular alumnos ━━━ (Omitido en cuenta personal)');
  */

  // ── Paso 3: Publicar anuncios ────────────────────────────────────────────
  console.log('\n━━━ Paso 3: Publicar anuncios ━━━');
  for (const curso of data.cursos) {
    try {
      const googleCourseId = courseMap[curso.id];
      if (!googleCourseId) continue;
      console.log(`  📢 Anunciando en "${curso.nombre}"...`);
      await publicarAnuncio(classroom, googleCourseId, curso.nombre);
      await sleep(300);
    } catch (err) {
      console.log(`  ❌ Error en anuncio: ${err.message || err}`);
    }
  }

  // ── Resumen ───────────────────────────────────────────────────────────────
  console.log('\n═══════════════════════════════════════════');
  console.log('  ⚠️  PASO FINAL REQUERIDO:');
  console.log('  1. Entra a https://classroom.google.com');
  console.log('  2. Verás las clases en gris (Provisionadas).');
  console.log('  3. Haz clic en el botón "ACEPTAR" (Accept) en cada una.');
  console.log('  4. Re-ejecuta este script para matricular y anunciar.');
  console.log('═══════════════════════════════════════════\n');

  console.log('  ✅ Orquestación (Paso Creación) completada');

  // Guardar mapa de IDs para referencia futura
  fs.writeFileSync(
    path.join(ROOT, 'cursos-2026', 'google_course_ids.json'),
    JSON.stringify(courseMap, null, 2)
  );
  console.log('  📝 IDs de Google guardados en cursos-2026/google_course_ids.json\n');
}

main().catch(err => {
  console.error('\n❌ Error fatal:', err.message ?? err);
  process.exit(1);
});
