import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const alumnoSchema = z.object({
  id: z.number(),
  nombre: z.string(),
  apellido: z.string(),
  email: z.string().email(),
  telefono: z.string(),
  fecha_nacimiento: z.string(),
  direccion: z.string(),
  cursosMatriculados: z.array(z.number())
});

const cursoSchema = z.object({
  id: z.number(),
  nombre: z.string(),
  descripcion: z.string(),
  aula: z.string(),
  horario: z.string(),
  profesor_id: z.number().optional(),
  profesor: z.object({
    id: z.number(),
    nombre: z.string(),
    apellido: z.string(),
    especialidad: z.string(),
    email: z.string(),
    telefono: z.string()
  }).nullable(),
  alumnos: z.array(z.number())
});

export const collections = {
  alumnos: defineCollection({
    loader: glob({ pattern: "*.json", base: "./src/content/alumnos" }),
    schema: alumnoSchema
  }),
  cursos: defineCollection({
    loader: glob({ pattern: "*.json", base: "./src/content/cursos" }),
    schema: cursoSchema
  })
};
