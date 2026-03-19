import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.join(__dirname, '..');
const dataPath = path.join(projectRoot, 'cursos-2026', '2026.json');
const contentPath = path.join(projectRoot, 'src', 'content');
const cursosPath = path.join(contentPath, 'cursos');
const alumnosPath = path.join(contentPath, 'alumnos');

// Crear directorios si no existen
fs.mkdirSync(cursosPath, { recursive: true });
fs.mkdirSync(alumnosPath, { recursive: true });

// Leer los datos estructurados
const rawData = fs.readFileSync(dataPath, 'utf-8');
const data = JSON.parse(rawData);

let cursosCreados = 0;
let alumnosCreados = 0;

// Procesar y normalizar Cursos
data.cursos.forEach(curso => {
  const profesor = data.profesores.find(p => p.id === curso.profesor_id);
  const alumnos = data.matriculas
    .filter(m => m.curso_id === curso.id)
    .map(m => m.alumno_id);

  const cursoData = {
    ...curso,
    profesor: profesor || null,
    alumnos
  };

  fs.writeFileSync(
    path.join(cursosPath, `${curso.id}.json`),
    JSON.stringify(cursoData, null, 2)
  );
  cursosCreados++;
});

// Procesar y normalizar Alumnos
data.alumnos.forEach(alumno => {
  const cursosMatriculados = data.matriculas
    .filter(m => m.alumno_id === alumno.id)
    .map(m => m.curso_id);

  const alumnoData = {
    ...alumno,
    cursosMatriculados
  };

  fs.writeFileSync(
    path.join(alumnosPath, `${alumno.id}.json`),
    JSON.stringify(alumnoData, null, 2)
  );
  alumnosCreados++;
});

console.log(`✅ Procesamiento exitoso.`);
console.log(`📚 ${cursosCreados} Cursos generados en src/content/cursos/`);
console.log(`🎓 ${alumnosCreados} Alumnos generados en src/content/alumnos/`);
