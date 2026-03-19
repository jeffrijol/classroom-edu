---
name: Assembly Astro Manager
description: Provides generalized debugging, workflow management, and building directives for Astro frameworks.
---

# Assembly Astro Manager Skill

## Directrices de Gestión
1. **Validación de Build:**
   - Antes de iniciar despliegues externos, siempre ejecutar `pnpm run build`.
   - Si existen errores de compilación por campos tipados incorrectamente (Zod) o sintaxis MDX, detener el flujo y corregir.
2. **Rutas Estáticas Dinámicas:**
   - En rutas dinámicas (ej. `[id].astro`), asegurar la correcta exportación de la función `getStaticPaths()`.
   - Pasar los `props` completos desde esta función para evitar llamadas extra.
3. **Optimización de Assets:**
   - Imágenes locales deben ser procesadas usando el componente `<Image>` de `astro:assets` en lugar de etiquetas `<img>` nativas, para lograr optimización y lazy loading automáticos.
