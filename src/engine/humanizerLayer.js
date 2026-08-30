// Module 3: Humanization Layer & Cadence/Burstiness Modulator
import { AI_CLICHES } from './nlpConstants';

export class HumanizerLayer {
  constructor(options = {}) {
    this.humanizationStrength = options.humanizationStrength ?? 0.8; // 0 to 1
  }

  /**
   * Scans text for AI clichés, robotic buzzwords, and repetitive templates,
   * replacing them with context-rich, natural human phrasing.
   */
  purgeAICliches(text) {
    let cleaned = text;
    const detectedCliches = [];

    AI_CLICHES.forEach(({ pattern, replacement, alternatives }) => {
      // Find matches for tracking
      const matches = cleaned.match(pattern);
      if (matches) {
        matches.forEach(m => detectedCliches.push({ original: m, replacement }));
      }

      cleaned = cleaned.replace(pattern, (match) => {
        // Pick an alternative dynamically for natural diversity
        const pool = [replacement, ...(alternatives || [])];
        const chosen = pool[Math.floor(Math.random() * pool.length)];

        // Preserve capitalization of match
        if (match[0] === match[0].toUpperCase() && match[0] !== match[0].toLowerCase()) {
          return chosen.charAt(0).toUpperCase() + chosen.slice(1);
        }
        return chosen;
      });
    });

    return { cleanedText: cleaned, detectedCliches };
  }

  /**
   * Modulates sentence rhythm, length, and syntactic structure
   * to create human-like burstiness and cadence.
   */
  modulateCadence(sentences) {
    if (!sentences || sentences.length === 0) return [];

    return sentences.map((sentence, index) => {
      let mod = sentence.trim();
      const words = mod.split(/\s+/);

      // If a sentence is very short (< 7 words), optionally expand with human depth
      if (words.length < 7 && Math.random() < this.humanizationStrength * 0.5) {
        mod = this.enrichShortSentence(mod);
      }

      // If sentence has monotone structure, inject natural human pacing (em-dash or appositive)
      if (words.length > 14 && Math.random() < this.humanizationStrength * 0.4) {
        mod = this.injectHumanPunctuation(mod);
      }

      return mod;
    });
  }

  enrichShortSentence(sentence) {
    const clean = sentence.replace(/[.?!]+$/, '');
    const humanQualifiers = [
      "—a reality that holds true across multiple contexts",
      ", reflecting a well-established pattern",
      "—which underscores its underlying significance",
      ", demonstrating practical value in everyday applications"
    ];
    const qualifier = humanQualifiers[Math.floor(Math.random() * humanQualifiers.length)];
    return `${clean} ${qualifier}.`;
  }

  injectHumanPunctuation(sentence) {
    // Look for comma + conjunction or mid-sentence clause to swap with em-dash for dramatic pacing
    if (sentence.includes(', which ')) {
      return sentence.replace(', which ', '—which ');
    }
    if (sentence.includes(', but ')) {
      return sentence.replace(', but ', '; however, ');
    }
    if (sentence.includes(', and ')) {
      return sentence.replace(', and ', '—and consequently, ');
    }
    return sentence;
  }
}
