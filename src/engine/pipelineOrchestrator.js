// Pipeline Orchestrator: Chains the 5 core modules and captures lifecycle snapshots
import { GrammarPreserver } from './grammarPreserver';
import { LogicEnhancer } from './logicEnhancer';
import { HumanizerLayer } from './humanizerLayer';
import { PlagiarismReducer } from './plagiarismReducer';
import { DetectorMetrics } from './detectorMetrics';

export class HumanizerPipeline {
  constructor(config = {}) {
    this.config = {
      tone: config.tone || 'academic', // 'academic' | 'investigative' | 'executive' | 'narrative'
      humanizationStrength: config.humanizationStrength ?? 0.8,
      logicDensity: config.logicDensity ?? 0.75,
      synonymDepth: config.synonymDepth ?? 0.65,
      perspectiveDensity: config.perspectiveDensity ?? 0.6,
      clauseReordering: config.clauseReordering ?? true,
      ...config
    };

    this.grammar = new GrammarPreserver();
    this.logic = new LogicEnhancer({ logicDensity: this.config.logicDensity });
    this.humanizer = new HumanizerLayer({ humanizationStrength: this.config.humanizationStrength });
    this.plagiarism = new PlagiarismReducer({
      synonymDepth: this.config.synonymDepth,
      perspectiveDensity: this.config.perspectiveDensity,
      clauseReordering: this.config.clauseReordering
    });
  }

  /**
   * Runs the complete end-to-end transformation pipeline
   */
  transform(inputText) {
    if (!inputText || !inputText.trim()) {
      return {
        originalText: "",
        humanizedText: "",
        stages: [],
        metricsBefore: DetectorMetrics.analyze(""),
        metricsAfter: DetectorMetrics.analyze(""),
        sentenceTransformations: []
      };
    }

    const metricsBefore = DetectorMetrics.analyze(inputText);
    const stages = [];

    // Stage 0: Input Layer
    stages.push({
      id: 'input',
      title: 'Input Layer',
      subtitle: 'Raw AI-generated ingestion & token breakdown',
      text: inputText,
      badge: `${metricsBefore.wordCount} words | ${metricsBefore.aiLikelihood}% AI Index`
    });

    // Stage 1: Grammar Preservation Module (Token & Anchor Lock)
    const { protectedText, tokenMap } = this.grammar.protectAnchors(inputText);
    stages.push({
      id: 'grammar',
      title: 'Grammar Preservation & Anchor Lock',
      subtitle: 'Secured technical acronyms, scientific terminology & citations',
      text: protectedText,
      badge: `${tokenMap.length} protected anchors`
    });

    // Stage 2: Humanization & Cliché Purging
    const { cleanedText, detectedCliches } = this.humanizer.purgeAICliches(protectedText);
    stages.push({
      id: 'humanizer_cliches',
      title: 'AI Cliché & Buzzword Purging',
      subtitle: 'Eliminated robotic tropes and formulaic templates',
      text: cleanedText,
      badge: `${detectedCliches.length} tropes eradicated`
    });

    // Paragraph & sentence segmentation
    const rawParagraphs = this.grammar.segmentSentences(cleanedText);

    // Stage 3: Logic Enhancer & Reasoning Flow
    const logicallyEnhancedParagraphs = rawParagraphs.map(sentences =>
      this.logic.enhanceParagraph(sentences, this.config.tone)
    );
    const textAfterLogic = logicallyEnhancedParagraphs.map(p => p.join(' ')).join('\n\n');
    stages.push({
      id: 'logic',
      title: 'Logic & Reasoning Flow Enhancer',
      subtitle: 'Inserted contextual transitions and combined staccato clauses',
      text: textAfterLogic,
      badge: 'Deliberate reasoning applied'
    });

    // Stage 4: Rhythm & Cadence Modulation
    const cadenceParagraphs = logicallyEnhancedParagraphs.map(sentences =>
      this.humanizer.modulateCadence(sentences)
    );

    // Stage 5: Plagiarism Reducer & Perspective Injection
    const finalProcessedParagraphs = cadenceParagraphs.map(sentences =>
      this.plagiarism.process(sentences, this.config.tone)
    );

    // Flatten and restore anchors
    const rawOutputWithPlaceholders = finalProcessedParagraphs.map(p => p.join(' ')).join('\n\n');
    const finalHumanizedText = this.grammar.restoreAnchors(rawOutputWithPlaceholders, tokenMap);

    stages.push({
      id: 'output',
      title: 'Output & Plagiarism Defense Layer',
      subtitle: 'Contextual synonyms, clause inversion & author perspective applied',
      text: finalHumanizedText,
      badge: 'Ready for human validation'
    });

    // Generate sentence-level mapping for granular UI inspection
    const originalSentences = this.grammar.segmentSentences(inputText).flat();
    const finalSentences = this.grammar.segmentSentences(finalHumanizedText).flat();
    const sentenceTransformations = originalSentences.map((orig, idx) => ({
      original: orig,
      humanized: finalSentences[idx] || finalSentences[finalSentences.length - 1] || orig,
      alternatives: this.generateSentenceAlternatives(orig, this.config.tone)
    }));

    const metricsAfter = DetectorMetrics.analyze(finalHumanizedText);

    return {
      originalText: inputText,
      humanizedText: finalHumanizedText,
      stages,
      metricsBefore,
      metricsAfter,
      sentenceTransformations,
      detectedCliches,
      protectedTokenCount: tokenMap.length
    };
  }

  /**
   * Generates 3 alternate humanized versions for a given sentence on the fly
   */
  generateSentenceAlternatives(sentence, tone = 'academic') {
    const { protectedText, tokenMap } = this.grammar.protectAnchors(sentence);
    const { cleanedText } = this.humanizer.purgeAICliches(protectedText);

    const alts = [];

    // Alt 1: Academic & Evidence-backed
    const alt1 = this.grammar.restoreAnchors(
      `Empirical evidence suggests that ${cleanedText.replace(/^[A-Z]/, c => c.toLowerCase())}`,
      tokenMap
    );
    alts.push(alt1);

    // Alt 2: Investigative & Direct
    const alt2 = this.grammar.restoreAnchors(
      `A critical evaluation highlights that ${cleanedText.replace(/^[A-Z]/, c => c.toLowerCase())}`,
      tokenMap
    );
    alts.push(alt2);

    // Alt 3: Concise & Impact-driven
    const alt3 = this.grammar.restoreAnchors(
      `In practical terms, ${cleanedText.replace(/^[A-Z]/, c => c.toLowerCase())}`,
      tokenMap
    );
    alts.push(alt3);

    return alts;
  }
}
