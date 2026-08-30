// Module 2: Logic Enhancer & Deliberate Reasoning Flow
import { REASONING_CONNECTORS } from './nlpConstants';

export class LogicEnhancer {
  constructor(options = {}) {
    this.logicDensity = options.logicDensity ?? 0.7; // 0 to 1
  }

  /**
   * Enhances a list of sentences within a paragraph by injecting logical coherence
   * and bridging disconnected thoughts.
   */
  enhanceParagraph(sentences, tone = 'academic') {
    if (!sentences || sentences.length === 0) return [];
    if (sentences.length === 1) return sentences;

    const result = [];
    let i = 0;

    while (i < sentences.length) {
      const current = sentences[i];
      const next = sentences[i + 1];

      // Check if we can combine a staccato pair of sentences into a cohesive logical unit
      if (next && this.canCombineLogically(current, next)) {
        const combined = this.synthesizeLogicalPair(current, next);
        result.push(combined);
        i += 2;
        continue;
      }

      // Check if we should insert a reasoning transition
      if (i > 0 && Math.random() < this.logicDensity) {
        const enhanced = this.injectTransition(current, i, sentences.length);
        result.push(enhanced);
      } else {
        result.push(current);
      }
      i++;
    }

    return result;
  }

  /**
   * Detects if two adjacent sentences describe complementary attributes,
   * e.g., "They provide oil and seeds. They are also beautiful."
   */
  canCombineLogically(s1, s2) {
    const s1Lower = s1.toLowerCase();
    const s2Lower = s2.toLowerCase();

    // Check for "also", "furthermore", "in addition", "they [verb]" patterns
    const hasAlsoOrToo = /\b(also|too|additionally|moreover|as well)\b/i.test(s2);
    const shortStaccato = s1.split(/\s+/).length <= 10 && s2.split(/\s+/).length <= 10;
    const sameSubject = (
      (/\bthey\b/i.test(s1) && /\bthey\b/i.test(s2)) ||
      (/\bthis\b/i.test(s1) && /\bthis\b/i.test(s2)) ||
      (/\bit\b/i.test(s1) && /\bit\b/i.test(s2))
    );

    return (hasAlsoOrToo || sameSubject) && shortStaccato;
  }

  /**
   * Synthesizes two fragmented sentences into a rich, deliberate structure
   */
  synthesizeLogicalPair(s1, s2) {
    // Strip trailing punctuation
    const clean1 = s1.replace(/[.?!]+$/, '').trim();
    const clean2 = s2.replace(/[.?!]+$/, '').trim();

    // Look for "They are also [adj]" or "It also [verb]"
    const alsoMatch = clean2.match(/(?:they|it|these|this)\s+(?:are|is)?\s*also\s+(.*)/i);
    if (alsoMatch) {
      const secondAttribute = alsoMatch[1];
      // e.g. "They provide oil and seeds. They are also beautiful."
      // -> "They provide oil and seeds, while concurrently offering striking [secondAttribute]."
      return `${clean1}, not only fulfilling functional needs but also offering distinctive ${secondAttribute}.`;
    }

    // Connect with deliberate causal or elaborative bridge
    const connectors = [
      ", which in turn facilitates",
      ", thereby reinforcing",
      "—a dynamic that directly supports",
      ", consequently allowing"
    ];
    const connector = connectors[Math.floor(Math.random() * connectors.length)];
    
    // Lowercase first letter of second sentence if connecting
    const s2Body = clean2.charAt(0).toLowerCase() + clean2.slice(1);
    return `${clean1}${connector} ${s2Body}.`;
  }

  /**
   * Injects a contextual reasoning connector at the start of a sentence
   */
  injectTransition(sentence, index, total) {
    // If sentence already starts with a recognized transition, don't duplicate
    if (/^(however|therefore|consequently|furthermore|moreover|specifically|in addition|as a result|thus|on the other hand)/i.test(sentence)) {
      return sentence;
    }

    // Determine category based on position & tone
    let category = 'corroborative';
    if (index === total - 1) {
      category = 'causal';
    } else if (index % 2 === 1) {
      category = Math.random() > 0.5 ? 'corroborative' : 'causal';
    }

    const pool = REASONING_CONNECTORS[category] || REASONING_CONNECTORS.corroborative;
    const connector = pool[Math.floor(Math.random() * pool.length)];

    const firstChar = sentence.charAt(0).toLowerCase();
    const rest = sentence.slice(1);

    return `${connector} ${firstChar}${rest}`;
  }
}
