---
name: Frontend Design
description: Create distinctive, production-grade frontend interfaces with high design quality using Tailwind CSS.
---

# Frontend Design Skill

Evita diseños genéricos. Las interfaces web construidas deben sentirse "Premium" y terminadas.

## Directrices Visuales
1. **Paleta de Colores Curada:**
   - Evita colores planos por defecto (ej. `bg-blue-500`). Usa paletas modernas tipo HSL o variables CSS.
   - Implementa gradientes sutiles (`bg-gradient-to-r`, `from-slate-900`, etc.) para fondos o textos destacados.
2. **Efectos de Profundidad (Glassmorphism):**
   - Usa `backdrop-blur-md bg-white/10 dark:bg-black/10` para crear tarjetas o contenedores flotantes.
   - Aplica sombras finas y orgánicas (`shadow-lg shadow-black/5`).
3. **Animaciones Dinámicas:**
   - Las interacciones de estado flotante (`hover:scale-[1.02]`, `transition-transform`) deben estar presentes en tarjetas y botones.
   - Aplica `duration-300 ease-out`.
4. **Tipografía:**
   - Utiliza una fuente sans-serif geométrica moderna (Inter, Roboto, Outfit) importada vía Google Fonts.
   - Respeta una estricta jerarquía de tamaños (`text-4xl font-extrabold tracking-tight` para títulos).
