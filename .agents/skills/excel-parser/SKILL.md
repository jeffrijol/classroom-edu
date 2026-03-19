---
name: Excel to Astro JSON Parser
description: Lee un archivo Excel, extrae las filas mapeando las columnas y genera archivos JSON estructurados con Zod para las Content Collections de Astro.
---

# Excel-to-Astro-JSON Skill

Esta habilidad asegura que la extracción de datos de un archivo `.xlsx` sea determinista y evite alucinaciones del modelo.

## Workflow de Ejecución

1. **Localizar el Archivo:**
   Asegúrate de que en el directorio `cursos-2026/` existe un archivo `.xlsx`.

2. **Crear Script en Node.js:**
   Desarrolla `scripts/process_excel.js`. Este script debe:
   - Utilizar la librería `xlsx`.
   - Leer el documento Excel usando `xlsx.readFile(ruta)`.
   - Extraer las hojas relevantes (`Alumnos`, `Cursos`).
   - Convertir las hojas a formato JSON usando `xlsx.utils.sheet_to_json`.

3. **Mapeo y Sanitización:**
   - Valida que las columnas obligatorias existan (ej. `Nombre`, `Email`, `Curso_ID`).
   - Formatea el JSON resultante para que coincida exactamente con los esquemas de Zod definidos en `src/content/config.ts`.
   - Ejemplo de esquema esperado:
     ```json
     {
       "id": "mat-101",
       "titulo": "Matemáticas 101",
       "alumnos": ["juan@ejemplo.com", "maria@ejemplo.com"]
     }
     ```

4. **Escritura en Disco:**
   - Guarda los archivos JSON generados dentro de `src/content/cursos/` y `src/content/alumnos/`.
   - Cada entidad (curso o alumno) debe ser un archivo `.json` independiente o un array dentro de un archivo principal, dependiendo de la configuración de Content Collections elegida.
