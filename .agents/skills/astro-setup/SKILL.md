---
name: Astro Setup
description: Provides installation, prerequisite checking, and project initialization for Astro websites.
---

# Astro Setup Skill

Esta habilidad asegura que la inicialización del proyecto Astro se realiza siguiendo un estándar predefinido, focalizado puramente en Astro sin la dependencia de frameworks JS adicionales como React.

## Pasos de Inicialización
1. **Verificar dependencias:** Asegurarse de que `pnpm` y Node.js estén instalados localmente.
2. **Crear el Proyecto:** 
   - Ejecutar `pnpm create astro@latest d:\desarrollo\mcp-classroom --template minimal --no-install`.
   - Navegar al directorio y ejecutar `pnpm install`.
3. **Instalar Integraciones Core:**
   - Ejecutar `pnpm astro add tailwind mdx`.
   - Confirmar las modificaciones automáticas en `astro.config.mjs`.
4. **Organización Extra:**
   - Crear directorios `src/components`, `src/layouts`, `src/content`, `src/assets`.
   - Limpiar el código boilerplate de `src/pages/index.astro`.
