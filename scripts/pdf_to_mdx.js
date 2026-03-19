import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PDFParse } from 'pdf-parse';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.join(__dirname, '..');
const contenidoDir = path.join(projectRoot, 'contenido');
const pagesDir = path.join(projectRoot, 'src', 'pages', 'cursos');

async function procesarPDFs() {
  const cursos = fs.readdirSync(contenidoDir).filter(dir => fs.statSync(path.join(contenidoDir, dir)).isDirectory());

  for (const cursoId of cursos) {
    const cursoDir = path.join(contenidoDir, cursoId);
    const outputDir = path.join(pagesDir, cursoId);
    
    // Crear el directorio destino (e.g. src/pages/cursos/101/)
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const archivos = fs.readdirSync(cursoDir).filter(file => file.endsWith('.pdf'));

    if (archivos.length === 0) {
      console.log(`⚠️ El curso ${cursoId} está en construcción (sin PDFs en ${cursoDir}).`);
      continue;
    }

    for (const archivo of archivos) {
      const filePath = path.join(cursoDir, archivo);
      const nombreBase = path.basename(archivo, '.pdf')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-') // slugify
        .replace(/(^-|-$)+/g, '');
      
      console.log(`Procesando ${archivo} para el curso ${cursoId}...`);
      
      const dataBuffer = fs.readFileSync(filePath);
      try {
        const parser = new PDFParse({ data: new Uint8Array(dataBuffer) });
        const data = await parser.getText();
        await parser.destroy();
        
        let texto = data.text
          .replace(/\n\s*\n/g, '\n\n')
          .replace(/([^\n])\n([^\n])/g, '$1 $2')
          .trim();

        const htmlContentRaw = texto.split('\n\n').map(p => `<p>${p}</p>`).join('');

        const mdxContent = `---
title: "${nombreBase.replace(/-/g, ' ')}"
---

import Layout from '../../../layouts/Layout.astro';
import Quiz from '../../../components/Quiz.astro';

export const quizData = [
  { pregunta: "¿Comprendiste el material principal de esta lección?", opciones: ["Sí, completamente", "A medias", "No mucho"], correcta: 0 },
  { pregunta: "¿Consideras útil este formato de lectura?", opciones: ["Muy útil", "Poco útil", "Nada útil"], correcta: 0 }
];

export const htmlContent = ${JSON.stringify(htmlContentRaw)};

<Layout title={\`Lección: ${nombreBase}\`}>
  <article class="prose prose-slate prose-lg max-w-4xl mx-auto py-12 px-6">
    <a href="/cursos/${cursoId}" class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium mb-6 transition-colors no-underline">
      <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
      Volver al Curso
    </a>

    <h1 class="text-4xl font-extrabold text-slate-900 mb-8 capitalize">${nombreBase.replace(/-/g, ' ')}</h1>
    
    <div class="text-slate-700 leading-relaxed space-y-6 bg-white p-10 rounded-3xl shadow-sm border border-slate-100" set:html={htmlContent}></div>

    <div class="mt-16 border-t border-slate-200 pt-12">
      <h2 class="text-3xl font-bold text-center mb-8 text-slate-800">Comprobación de Conocimiento</h2>
      <Quiz 
        id="quiz-${cursoId}-${nombreBase}" 
        preguntas={quizData} 
        tiempoSegundos={120} 
      />
    </div>
  </article>
</Layout>
`;

        const mdxPath = path.join(outputDir, `${nombreBase}.mdx`);
        fs.writeFileSync(mdxPath, mdxContent);
        console.log(`✅ MDX generado exitosamente: src/pages/cursos/${cursoId}/${nombreBase}.mdx`);

      } catch (error) {
        console.error(`Error al procesar ${archivo}:`, error);
      }
    }
  }
}

procesarPDFs();
