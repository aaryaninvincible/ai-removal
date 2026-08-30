// Module 1: Grammar Preservation & Technical Anchor Protection
import { PROTECTED_TECHNICAL_REGEX } from './nlpConstants';

export class GrammarPreserver {
  constructor(options = {}) {
    this.strictness = options.strictness || 0.8;
  }

  /**
   * Identifies protected tokens (technical jargon, formulas, acronyms, proper nouns)
   * and wraps them in safe placeholders so downstream modules cannot corrupt them.
   */
  protectAnchors(text) {
    const protectedTokens = [];
    let tokenizedText = text;

    // 1. Identify regex-based technical terms & acronyms
    PROTECTED_TECHNICAL_REGEX.forEach((pattern) => {
      tokenizedText = tokenizedText.replace(pattern, (match) => {
        // Skip common short English words
        if (match.length <= 2 && /^(is|at|in|on|to|by|or|as|an|of)$/i.test(match)) return match;
        const placeholder = `__PROTECTED_TOKEN_${protectedTokens.length}__`;
        protectedTokens.push({ placeholder, original: match, type: 'technical' });
        return placeholder;
      });
    });

    // 2. Identify in-text citations like (Smith et al., 2023) or [1, 2]
    const citationRegex = /(\([A-Z][a-zA-Z\s]+(?:et al\.)?,?\s*\d{4}\)|\[\d+(?:,\s*\d+)*\])/g;
    tokenizedText = tokenizedText.replace(citationRegex, (match) => {
      const placeholder = `__PROTECTED_TOKEN_${protectedTokens.length}__`;
      protectedTokens.push({ placeholder, original: match, type: 'citation' });
      return placeholder;
    });

    return {
      protectedText: tokenizedText,
      tokenMap: protectedTokens
    };
  }

  /**
   * Restores protected tokens back into the processed text
   */
  restoreAnchors(text, tokenMap = []) {
    let restored = text;
    tokenMap.forEach(({ placeholder, original }) => {
      restored = restored.replaceAll(placeholder, original);
    });
    return restored;
  }

  /**
   * Splits text into coherent sentences while preserving paragraph breaks
   */
  segmentSentences(text) {
    // Preserve paragraphs
    const paragraphs = text.split(/\n+/);
    return paragraphs.map((p) => {
      if (!p.trim()) return [];
      // Split on sentence boundaries (., !, ?) not preceded by abbreviations
      const sentences = p
        .replace(/([.?!])\s+(?=[A-Z0-9"“'])/g, '$1|SPLIT|')
        .split('|SPLIT|')
        .map(s => s.trim())
        .filter(Boolean);
      return sentences;
    });
  }

  /**
   * Validates that sentence structure remains grammatically viable
   */
  validateStructure(original, rewritten) {
    const origWords = original.split(/\s+/).length;
    const newWords = rewritten.split(/\s+/).length;
    // Disallow wild expansions or catastrophic drops
    const ratio = newWords / (origWords || 1);
    return ratio >= 0.4 && ratio <= 2.5;
  }
}
