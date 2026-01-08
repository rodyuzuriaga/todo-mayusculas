
import React from 'react';

export const SEOUniverse: React.FC = () => {
  // Generamos un "diccionario" de variaciones para maximizar el Long Tail SEO
  const verbs = ['convertir', 'pasar', 'cambiar', 'transformar', 'editar', 'formatear', 'convert', 'change', 'format', 'transform', 'switch'];
  const targets = ['mayúsculas', 'minúsculas', 'letras grandes', 'letras pequeñas', 'capitalización', 'uppercase', 'lowercase', 'title case', 'sentence case'];
  const contexts = ['online', 'gratis', 'free', 'rápido', 'fast', 'profesional', 'tool', 'herramienta', 'web', 'browser', 'texto', 'text'];
  const specs = ['inteligente', 'smart', 'gramática', 'grammar', 'nombres propios', 'proper names', 'títulos', 'titles'];

  const allTopics: string[] = [];

  // Triplicamos la fuerza combinatoria
  verbs.forEach(v => {
    targets.forEach(t => {
      contexts.forEach(c => {
        specs.forEach(s => {
          allTopics.push(`${v} ${t} ${c} ${s}`);
          allTopics.push(`${t} ${v} ${s} ${c}`);
        });
      });
    });
  });

  // Añadimos variaciones específicas solicitadas por el usuario (Santa María de...)
  const specialCases = [
    "Santa María de conversion rules",
    "How to capitalize Spanish names correctly",
    "Capitalización inteligente de apellidos españoles",
    "Convertir texto sin perder gramática de preposiciones",
    "Todo mayúsculas sin errores",
    "All uppercase for creative writing",
    "Lowercase converter for programmers",
    "Herramienta para community managers mayúsculas",
    "SEO text formatter tool free"
  ];

  const finalUniverse = [...allTopics.slice(0, 1000), ...specialCases];

  return (
    <div className="seo-shadow-content" aria-hidden="true">
      <h2>Variaciones de Búsqueda y Temas Relacionados</h2>
      <ul>
        {finalUniverse.map((topic, i) => (
          <li key={i}>{topic}</li>
        ))}
      </ul>
      <p>
        Esta aplicación de TODO Mayúsculas y ALL Uppercase permite a los usuarios
        gestionar el formato de sus textos de manera eficiente. Ideal para redactores, 
        estudiantes y profesionales que buscan rapidez. Soporta múltiples idiomas 
        detectando automáticamente el contexto gramatical del español e inglés.
      </p>
    </div>
  );
};
