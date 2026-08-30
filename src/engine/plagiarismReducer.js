// Module 4: Plagiarism Reducer (Synonyms, Clause Inversion & Author Perspective)
import { SYNONYM_MAP, PERSPECTIVE_MARKERS } from './nlpConstants';

export class PlagiarismReducer {
  constructor(options = {}) {
    this.synonymDepth = options.synonymDepth ?? 0.6; // 0 to 1
    this.perspectiveDensity = options.perspectiveDensity ?? 0.5; // 0 to 1
    this.clauseReordering = options.clauseReordering ?? true;
  }

  /**
   * Applies synonym substitution, clause reordering, and perspective markers.
   */
  process(sentences, tone = 'academic') {
    if (!sentences || sentences.length === 0) return [];

    let processed = sentences.map((sentence, idx) => {
      let current = sentence;

      // 1. Reorder clauses if applicable
      if (this.clauseReordering && Math.random() < 0.6) {
        current = this.reorderClauses(current);
      }

      // 2. Perform intelligent contextual synonym substitution
      current = this.substituteSynonyms(current);

      return current;
    });

    // 3. Inject author's perspective marker into the opening or key analytical sentence
    processed = this.injectPerspectiveMarkers(processed, tone);

    return processed;
  }

  /**
   * Reorders clauses safely, e.g.:
   * "X is widely cultivated because they are useful" -> "Given their practical utility, X is widely cultivated"
   * "Because X, Y" -> "Y occurs primarily because X"
   */
  reorderClauses(sentence) {
    let text = sentence.trim();

    // Pattern: [Subject + Verb + Object] because [Reason]
    // e.g. "Sunflowers are widely cultivated because they are useful."
    const becauseMatch = text.match(/^(.+?)\s+because\s+(.+?)[.?!]?$/i);
    if (becauseMatch) {
      const mainClause = becauseMatch[1].trim();
      const reasonClause = becauseMatch[2].trim();

      // Transform into fronted participial / causal structure
      const frontedOptions = [
        `Given that ${reasonClause}, ${mainClause.charAt(0).toLowerCase() + mainClause.slice(1)}.`,
        `Owing to the fact that ${reasonClause}, ${mainClause.charAt(0).toLowerCase() + mainClause.slice(1)}.`,
        `${mainClause}, particularly as ${reasonClause}.`
      ];
      return frontedOptions[Math.floor(Math.random() * frontedOptions.length)];
    }

    // Pattern: "Although [Clause A], [Clause B]" -> "[Clause B], notwithstanding [Clause A]"
    const althoughMatch = text.match(/^although\s+(.+?),\s*(.+?)[.?!]?$/i);
    if (althoughMatch) {
      const clauseA = althoughMatch[1].trim();
      const clauseB = althoughMatch[2].trim();
      return `${clauseB}, even though ${clauseA}.`;
    }

    return text;
  }

  /**
   * Substitutes common adjectives, verbs, and generic nouns with contextually rich synonyms
   */
  substituteSynonyms(sentence) {
    let result = sentence;

    Object.keys(SYNONYM_MAP).forEach((word) => {
      // Don't replace if it is inside a protected token placeholder
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      if (regex.test(result) && Math.random() < this.synonymDepth) {
        const pool = SYNONYM_MAP[word];
        const replacement = pool[Math.floor(Math.random() * pool.length)];

        result = result.replace(regex, (match) => {
          // Preserve case
          if (match[0] === match[0].toUpperCase() && match[0] !== match[0].toLowerCase()) {
            return replacement.charAt(0).toUpperCase() + replacement.slice(1);
          }
          return replacement;
        });
      }
    });

    return result;
  }

  /**
   * Injects author's perspective markers to create an authentic human analytical viewpoint
   */
  injectPerspectiveMarkers(sentences, tone = 'academic') {
    if (!sentences || sentences.length === 0) return sentences;

    const markers = PERSPECTIVE_MARKERS[tone] || PERSPECTIVE_MARKERS.academic;
    const result = [...sentences];

    // Pick 1 sentence (either first sentence or key analytical sentence) to anchor perspective
    if (Math.random() < this.perspectiveDensity && result.length > 0) {
      const targetIndex = result.length > 2 ? 0 : 0;
      const target = result[targetIndex];

      // If it doesn't already have a strong perspective opener
      if (!/^(our|we|in our|evidence|this suggests|a closer|practical|when we)/i.test(target)) {
        const marker = markers[Math.floor(Math.random() * markers.length)];
        const cleanTarget = target.replace(/^[A-Z]/, c => c.toLowerCase());
        result[targetIndex] = `${marker} ${cleanTarget}`;
      }
    }

    return result;
  }
}
