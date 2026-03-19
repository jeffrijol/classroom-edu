---
name: Astro Architecture & Patterns
description: Enforce enterprise-grade SSG architectural patterns, Content Collections, and native component strategy.
---

# Astro Architecture & Patterns Skill

## Patrones a Implementar
1. **Aislamiento de Lógica (Native Astro Scripts):**
   - El código interactivo (ej. Quiz, Gráficos) se implementará usando etiquetas `<script>` dentro de componentes `.astro`, apoyándose en Vanilla JS y Web Components nativos.
   - Evita integrar o sugerir el uso de React, Vue o Svelte a menos que el usuario lo solicite explícitamente.
   - El resto de la UI debe permanecer estática o interactuar a través del manejo directo del DOM de baja sobrecarga.
2. **Content Collections:**
   - Obligatorio usar `src/content/config.ts` con Zod (`defineCollection`) para toda la data en JSON o MDX.
   - Usar `getCollection` para mapear los recursos de aprendizaje en compilación.
3. **Gestión de Estado Ligero:**
   - Preferir usar `localStorage` y `sessionStorage` nativos sincronizados con eventos estándar del navegador (ej. `window.addEventListener('storage', ...)`).
   - Para compartir estado reactivo complejo puramente con JS Vanilla, utiliza librerías ligeras como `nanostores` sin adaptador de framework o signals nativas.
