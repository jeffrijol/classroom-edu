---
name: Google Classroom Orchestrator
description: Instrucciones y flujo para automatizar la creación de cursos, matrícula y anuncios en Google Classroom.
---

# Classroom Orchestrator Skill

Esta habilidad gestiona de forma segura el puente entre el despliegue del MSV y la plataforma Google Classroom.

## Flujo Crítico (Mandatorio)

1. **Obtener URL de Producción:**
   El agente no debe iniciar este proceso hasta no tener confirmación de que el frontend fue desplegado y contar con la URL pública (ej. de Firebase Hosting).

2. **Parsing de Alumnos y Cursos:**
   Extraer del JSON o base de datos estática:
   - Nombre y Descripción del Curso.
   - Listado de correos de alumnos correspondientes a ese curso.

3. **Human-in-the-Loop Constraint:**
   **[ALERTA]** El agente se detendrá aquí y usará `notify_user` o un Artifact para pedir aprobación. Mostrará un resumen de la acción destructiva/de estado que está por realizar en Classroom. No continuará sin confirmación.

4. **Ejecución Vía MCP o API Node.js:**
   - Si se detecta la herramienta `classroom_create_course`, usarla pasándole el título y descripción.
   - Devolver el `courseId` resultante.
   - Si se detecta `classroom_add_student`, iterar sobre la lista de emails y matricularlos utilizando el `courseId`.
   - Si se detecta `classroom_post_announcement`, publicar un anuncio amigable que contenga:
     - Un saludo a los estudiantes.
     - La URL del portal educativo estático que has alojado.

5. **Manejo de Errores y Alternativas:**
   - Si los servidores MCP de Classroom no están disponibles en las Tools del agente, el agente deberá escribir un script en Node.js que emplee el paquete `googleapis` utilizando el JSON de cuenta de servicio (`credentials.json`). Este script replicará el comportamiento exacto de los pasos 4 (Create, Add, Assign).
