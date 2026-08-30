// Module 5: AI-Detection & Plagiarism Risk Analyzer
import { AI_CLICHES } from './nlpConstants';

export class DetectorMetrics {
  /**
   * Analyzes text and returns comprehensive AI-detection & writing authenticity metrics
   */
  static analyze(text) {
    if (!text || !text.trim()) {
      return {
        aiLikelihood: 0,
        humanAuthenticity: 100,
        perplexity: 0,
        burstiness: 0,
        typeTokenRatio: 0,
        clicheCount: 0,
        avgSentenceLength: 0,
        sentenceLengthVariance: 0,
        plagiarismRisk: 0,
        clicheList: [],
        readingTimeMinutes: 0,
        gradeLevel: "N/A"
      };
    }

    const words = text.match(/\b[a-zA-Z0-9'-]+\b/g) || [];
    const totalWords = words.length;

    // Sentence extraction
    const rawSentences = text
      .replace(/([.?!])\s+(?=[A-Z0-9"“'])/g, '$1|SPLIT|')
      .split('|SPLIT|')
      .map(s => s.trim())
      .filter(Boolean);

    const sentenceLengths = rawSentences.map(s => (s.match(/\b\w+\b/g) || []).length);
    const avgSentenceLength = totalWords > 0 && rawSentences.length > 0
      ? totalWords / rawSentences.length
      : 0;

    // 1. Calculate Burstiness (Standard deviation of sentence lengths)
    let variance = 0;
    if (rawSentences.length > 1) {
      const sumSquaredDiffs = sentenceLengths.reduce((sum, len) => sum + Math.pow(len - avgSentenceLength, 2), 0);
      variance = sumSquaredDiffs / rawSentences.length;
    }
    const burstiness = Math.round(Math.sqrt(variance) * 10) / 10;

    // 2. Vocabulary Diversity (Type-Token Ratio)
    const uniqueWords = new Set(words.map(w => w.toLowerCase()));
    const typeTokenRatio = totalWords > 0 ? Math.round((uniqueWords.size / totalWords) * 100) : 0;

    // 3. Scan for AI Clichés
    let detectedCliches = [];
    AI_CLICHES.forEach(({ pattern, replacement }) => {
      const matches = text.match(pattern);
      if (matches) {
        matches.forEach(m => detectedCliches.push({ phrase: m, suggestion: replacement }));
      }
    });

    // 4. Perspective & Reasoning Markers check
    const hasPerspectiveMarker = /\b(our findings|our evaluation|empirical|this suggests|in practice|a closer inspection|notably|specifically|therefore|consequently)\b/i.test(text);

    // 5. Calculate AI Likelihood (0 to 100)
    // Monotonous burstiness (< 3) + Clichés + Repetitive sentence lengths = High AI score
    let aiScore = 50; // base

    // Cliché penalty
    aiScore += detectedCliches.length * 15;

    // Burstiness reward/penalty: High burstiness (human) reduces AI score
    if (burstiness > 7) aiScore -= 25;
    else if (burstiness > 4) aiScore -= 15;
    else if (burstiness < 2 && rawSentences.length > 2) aiScore += 20;

    // Type-token ratio
    if (typeTokenRatio > 70) aiScore -= 15;
    else if (typeTokenRatio < 45) aiScore += 15;

    // Perspective marker reward
    if (hasPerspectiveMarker) aiScore -= 18;

    // Clamp
    aiScore = Math.max(2, Math.min(98, Math.round(aiScore)));
    const humanScore = 100 - aiScore;

    // 6. Plagiarism Risk Index (based on genericness and sequence repetition)
    let plagiarismRisk = Math.max(5, Math.min(90, Math.round((100 - typeTokenRatio) * 0.6 + (detectedCliches.length * 8))));

    // 7. Perplexity Approximation (10 to 100 scale)
    const perplexity = Math.min(99, Math.round((typeTokenRatio * 0.5) + (burstiness * 4) + (hasPerspectiveMarker ? 15 : 0)));

    // 8. Flesch-Kincaid Approximate Grade Level
    const syllables = words.reduce((acc, w) => acc + DetectorMetrics.countSyllables(w), 0);
    let gradeLevel = "8th - 10th Grade";
    if (totalWords > 0 && rawSentences.length > 0) {
      const fkScore = 0.39 * (totalWords / rawSentences.length) + 11.8 * (syllables / totalWords) - 15.59;
      if (fkScore >= 16) gradeLevel = "Post-Graduate Research";
      else if (fkScore >= 13) gradeLevel = "College Level";
      else if (fkScore >= 11) gradeLevel = "High School Advanced";
      else if (fkScore >= 8) gradeLevel = "General Audience";
      else gradeLevel = "Elementary / Basic";
    }

    return {
      aiLikelihood: aiScore,
      humanAuthenticity: humanScore,
      perplexity,
      burstiness,
      typeTokenRatio,
      clicheCount: detectedCliches.length,
      clicheList: detectedCliches,
      avgSentenceLength: Math.round(avgSentenceLength * 10) / 10,
      sentenceLengthVariance: Math.round(variance),
      plagiarismRisk,
      gradeLevel,
      wordCount: totalWords,
      charCount: text.length,
      readingTimeMinutes: Math.max(1, Math.ceil(totalWords / 200))
    };
  }

  static countSyllables(word) {
    const clean = word.toLowerCase().replace(/[^a-z]/g, '');
    if (!clean) return 1;
    if (clean.length <= 3) return 1;
    const matches = clean.match(/[aeiouy]{1,2}/g);
    return matches ? matches.length : 1;
  }
}
