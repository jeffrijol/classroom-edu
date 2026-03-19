# 🎓 Plataforma Educativa MCP — 2026

Una plataforma de gestión de aprendizaje (LMS) estática de alto rendimiento construida con **Astro**, **Tailwind CSS** y **MDX**, integrada con **Google Classroom** y desplegada en **Firebase Hosting**.

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js (v20 o superior)
- pnpm o npm
- Credenciales de Google Cloud (`credentials.json`) en la raíz del proyecto.

### Instalación
```bash
pnpm install
```

### Ejecución Local
```bash
pnpm dev
```
La aplicación estará disponible en `http://localhost:4321`.

## 🛠️ Scripts de Automatización

### 1. Procesamiento de Matrículas (JSON → Astro)
Normaliza el archivo `cursos-2026/2026.json` y genera las colecciones de contenido.
```bash
node scripts/process_data.js
```

### 2. Generación de Lecciones (PDF → MDX)
Convierte todos los PDFs alojados en `contenido/` a lecciones interactivas en MDX.
```bash
node scripts/pdf_to_mdx.js
```

### 3. Orquestación Google Classroom
Crea los cursos, matricula alumnos (si aplica) y publica el anuncio con la URL del portal.
```bash
node scripts/classroom_orchestrator.js
```

## 🏗️ Despliegue en Producción

Para compilar y desplegar en Firebase Hosting:
```bash
pnpm build
pnpm dlx firebase-tools deploy --only hosting
```
URL de producción: **[https://plataforma-educativa-mvp.web.app](https://plataforma-educativa-mvp.web.app)**

## 📂 Estructura del Proyecto

- `src/pages/cursos/`: Generación dinámica de rutas de aprendizaje.
- `src/components/`: Componentes web interactivos (Quiz, Gráficos).
- `contenido/`: Almacén de PDFs de origen.
- `docs/`: Documentación técnica detallada (Arquitectura, Credenciales).

## 📄 Licencia
Este proyecto es privado para uso institucional.
