# Reglas del Proyecto (Frontend y Orquestación)

Esta regla obliga a todos los agentes que intervengan en este proyecto a seguir las siguientes directrices de forma estricta:

## 1. No-Backend Policy
- **Prohibición de Bases de Datos Activas:** No debes inicializar ni configurar servicios como Firestore, PostgreSQL, o MongoDB.
- **Prohibición de Auth:** No se permite Firebase Auth ni otro proveedor de autenticación de backend.
- **Estado Estático:** Toda la información sobre cursos, alumnos o material se genera en tiempo de compilación (Build Time). El resultado son archivos estáticos servidos desde el directorio de build (`dist/`).
- **Persistencia en Cliente:** Para el caso de evaluaciones (`Quiz`) u otras interacciones efímeras del usuario, todo se almacenará en el `localStorage` del navegador que corre la aplicación y no en un servidor propio.

## 2. Human-in-the-Loop para la Matrícula e Invitaciones
- **Matrículas Sensibles:** Debido a que el proyecto envía notificaciones a usuarios, **toda ejecución de matrículas o invitaciones a Google Classroom REQUIERE aprobación humana explícita**.
- **Procedimiento Obligatorio:** Antes de ejecutar cualquier script o herramienta que altere el entorno de Classroom, el agente **debe detenerse** (usando la herramienta correspondiente de revisión o `notify_user`) y presentar de manera visual:
  - Cuántos cursos se van a crear.
  - El listado de alumnos (o el número si es muy grande).
  - El borrador del anuncio (incluyendo la URL pública).
- Sólo cuando el usuario escriba su validación expresa en chat, el agente podrá continuar.
