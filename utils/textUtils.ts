
// Unificamos los diccionarios para que sea "Universalmente Inteligente"
// Agregamos más palabras que estéticamente funcionan mejor en minúscula (conectores, auxiliares, adverbios comunes)
const ALL_SMALL_WORDS = new Set([
  // Español - Preposiciones, artículos y conjunciones
  'a', 'ante', 'bajo', 'con', 'contra', 'de', 'desde', 'durante', 'en', 'entre', 'hacia', 'hasta', 'mediante', 'para', 'por', 'según', 'sin', 'sobre', 'tras',
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas',
  'y', 'e', 'o', 'u', 'ni', 'pero', 'mas', 'del', 'al', 'si', 'como', 'sino', 'ya', 'esta', 'está', 'este', 'esta', 'donde', 'cuando', 'que', 'qué',
  
  // Inglés - Prepositions, articles, conjunctions and short auxiliaries
  // Aunque algunos manuales de estilo capitalizan "Be" o "Is", 
  // para un look "moderno/minimalista" es preferible dejarlos en minúscula.
  'a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'if', 'in', 'nor', 'of', 'off', 'on', 'or', 'per', 'so', 'the', 'to', 'up', 'via', 'yet', 'with',
  'be', 'is', 'am', 'are', 'was', 'were', 'been', 'being', 'do', 'does', 'did', 'has', 'have', 'had', 'any', 'some', 'my', 'your', 'his', 'her', 'its', 'our', 'their'
]);

export const toSmartTitleCase = (text: string): string => {
  if (!text) return '';
  
  const lines = text.split('\n');
  
  const transformedLines = lines.map(line => {
    // Dividimos por espacios preservando la estructura
    const words = line.split(/(\s+)/);
    if (words.length === 0) return '';

    let actualWordIndex = 0;
    const wordCount = words.filter(w => /\S/.test(w)).length;

    return words.map((word) => {
      if (!/\S/.test(word)) return word; 

      // Limpiamos puntuación para la comparación
      const cleanWord = word.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()¡!¿?]/g, "");
      
      const isFirst = actualWordIndex === 0;
      const isLast = actualWordIndex === wordCount - 1;
      const isSmall = ALL_SMALL_WORDS.has(cleanWord);
      
      actualWordIndex++;

      // La primera y última palabra de cada frase SIEMPRE se capitalizan
      if (isFirst || isLast || !isSmall) {
        // Manejo especial para palabras que empiezan con signos (¿Hola -> ¿Hola)
        return word.replace(/\w+/, (match) => match.charAt(0).toUpperCase() + match.slice(1).toLowerCase());
      }
      
      return word.toLowerCase();
    }).join('');
  });

  return transformedLines.join('\n');
};

export const toUpperCase = (text: string): string => text.toUpperCase();
export const toLowerCase = (text: string): string => text.toLowerCase();
export const toSentenceCase = (text: string): string => {
  if (!text) return '';
  // Capitaliza la primera letra después de cada punto, signo de exclamación o interrogación
  return text.toLowerCase().replace(/(^\s*|[.!?]\s+)([a-zñáéíóú])/g, (match) => match.toUpperCase());
};
