# Arquitectura Cloud — Plataforma Educativa MVP

Esta aplicación utiliza el **AI Tech Stack 1** de alto rendimiento, optimizado para entrega de contenido educativo estático impulsado por datos dinámicos de Google Classroom.

## Diagrama de Arquitectura

```mermaid
graph TD
    subgraph Local [Entorno de Desarrollo]
        JSON["Cursos/Alumnos (JSON)"]
        PDF["Material PDF"]
        PData["process_data.js"]
        PMDX["pdf_to_mdx.js"]
        Orch["Classroom Orchestrator"]
    end

    subgraph Cloud [Google Cloud Platform]
        GClass["Google Classroom API"]
        GFire["Firebase Hosting (Astro Static)"]
    end

    subgraph Frontend [Aplicación Web Astro]
        AWeb["Portal Educativo (A11y + SEO)"]
        Quiz["Web Component: Quiz"]
    end

    JSON --> PData --> AWeb
    PDF --> PMDX --> AWeb
    AWeb -- Despliegue --> GFire
    Orch -- Crea Cursos --> GClass
    Orch -- Publica Link --> GClass
    GClass -- Notifica Estudiantes --> Student["Estudiante"]
    Student -- Accede --> GFire
```

## Componentes Clave

### 1. Generación de Contenido (Static Site Generation - SSG)
- **Astro.build**: Motor principal que transforma datos y archivos MDX en páginas HTML ultra rápidas.
- **MDX**: Permite insertar componentes interactivos (como el Quiz) directamente dentro del contenido educativo extraído de los PDFs.
- **Tailwind CSS**: Garantiza un diseño "premium" y responsivo sin sacrificar la velocidad.

### 2. Procesamiento de Datos
- **Node.js Scripts**: Automatizan la normalización de datos (`2026.json`) y la conversión de PDFs a lecciones web legibles.
- **Content Collections**: Astro valida los datos de alumnos y cursos mediante esquemas de **Zod**, asegurando integridad estructural antes de compilar.

### 3. Infraestructura y Despliegue
- **Firebase Hosting**: Aloja el sitio estático globalmente con baja latencia.
- **Google Cloud (Unificado)**: Centraliza la gestión de APIs (Classroom) y el alojamiento en un único proyecto (`plataforma-educativa-mvp`).

### 4. Orquestación Educational
- **Google Classroom API**: Actúa como el Sistema de Gestión de Aprendizaje (LMS). La plataforma **no intenta reemplazar** a Classroom, sino extenderla, delegando en ella la comunicación y la gestión de usuarios, mientras el contenido vive en la web optimizada.

## Flujo de Datos
1. Las fuentes de verdad son el archivo **JSON de matrícula** y los **PDFs de contenido**.
2. Los scripts transforman estas fuentes en archivos compatibles con **Astro**.
3. El sitio se despliega en **Firebase**.
4. El script de orquestación sincroniza **Google Classroom**, creando las clases y publicando el enlace al sitio desplegado.
