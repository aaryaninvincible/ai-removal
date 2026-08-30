import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Navbar } from './components/Navbar';
import { InputPanel } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';
import { ControlsPanel } from './components/ControlsPanel';
import { MetricsDashboard } from './components/MetricsDashboard';
import { HistoryModal } from './components/HistoryModal';
import { ApiKeyModal } from './components/ApiKeyModal';
import { HumanizerPipeline } from './engine/pipelineOrchestrator';
import { DetectorMetrics } from './engine/detectorMetrics';
import { rewriteWithGemini } from './engine/llmBridge';
import { SAMPLE_PRESETS } from './engine/nlpConstants';
import './App.css';

export function App() {
  // Preset 0: Sunflower example from the prompt
  const initialPreset = SAMPLE_PRESETS[0];

  const [inputText, setInputText] = useState(initialPreset.aiText);
  const [humanizedText, setHumanizedText] = useState('');
  const [selectedPresetId, setSelectedPresetId] = useState(initialPreset.id);
  const [tone, setTone] = useState('academic'); // 'academic' | 'investigative' | 'executive' | 'narrative'
  const [activeEngine, setActiveEngine] = useState('local'); // 'local' | 'gemini'
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('gemini_api_key') || 'AIzaSyBLuY2IJfmQqgKfzVUymb2AHZLMK0KIk54');
  const [isProcessing, setIsProcessing] = useState(false);

  // Sliders configuration
  const [config, setConfig] = useState({
    humanizationStrength: 0.85,
    logicDensity: 0.8,
    synonymDepth: 0.65,
    perspectiveDensity: 0.7,
    clauseReordering: true
  });

  // Pipeline telemetry & sentence mapping
  const [stages, setStages] = useState([]);
  const [sentenceTransformations, setSentenceTransformations] = useState([]);
  const [detectedCliches, setDetectedCliches] = useState([]);
  const [protectedTokenCount, setProtectedTokenCount] = useState(0);

  // Metrics
  const [metricsBefore, setMetricsBefore] = useState(() => DetectorMetrics.analyze(initialPreset.aiText));
  const [metricsAfter, setMetricsAfter] = useState(() => DetectorMetrics.analyze(''));

  // Modals
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isApiKeyOpen, setIsApiKeyOpen] = useState(false);
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('rewrite_history') || '[]');
    } catch {
      return [];
    }
  });

  // Update live input metrics when user types
  useEffect(() => {
    const analyzed = DetectorMetrics.analyze(inputText);
    setMetricsBefore(analyzed);
  }, [inputText]);

  // Execute transformation
  const handleTransform = useCallback(async () => {
    if (!inputText.trim()) return;
    setIsProcessing(true);

    try {
      if (activeEngine === 'gemini' && apiKey) {
        // Deep neural LLM synthesis
        const resultText = await rewriteWithGemini({
          apiKey,
          text: inputText,
          tone,
          logicDensity: config.logicDensity
        });

        const pipeline = new HumanizerPipeline({ tone, ...config });
        const localTelemetry = pipeline.transform(inputText);

        setHumanizedText(resultText);
        setStages(localTelemetry.stages);
        setSentenceTransformations(localTelemetry.sentenceTransformations);
        setDetectedCliches(localTelemetry.detectedCliches);
        setProtectedTokenCount(localTelemetry.protectedTokenCount);

        const analyzedAfter = DetectorMetrics.analyze(resultText);
        setMetricsAfter(analyzedAfter);

        // Record history
        saveToHistory(inputText, resultText, tone, localTelemetry.metricsBefore, analyzedAfter);
      } else {
        // Deterministic 5-layer pipeline
        const pipeline = new HumanizerPipeline({ tone, ...config });
        const result = pipeline.transform(inputText);

        setHumanizedText(result.humanizedText);
        setStages(result.stages);
        setSentenceTransformations(result.sentenceTransformations);
        setDetectedCliches(result.detectedCliches);
        setProtectedTokenCount(result.protectedTokenCount);
        setMetricsAfter(result.metricsAfter);

        // Confetti celebration if AI likelihood drops significantly
        if (result.metricsBefore.aiLikelihood - result.metricsAfter.aiLikelihood > 35) {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#a855f7', '#06b6d4', '#10b981']
          });
        }

        // Record history
        saveToHistory(inputText, result.humanizedText, tone, result.metricsBefore, result.metricsAfter);
      }
    } catch (err) {
      console.error("Transformation failed:", err);
      alert(`Transformation notice: ${err.message}. Reverting to built-in NLP engine.`);
      setActiveEngine('local');
    } finally {
      setIsProcessing(false);
    }
  }, [inputText, tone, config, activeEngine, apiKey]);

  // Save entry to localStorage history
  const saveToHistory = (orig, humanized, selectedTone, mBefore, mAfter) => {
    const entry = {
      id: `hist_${Date.now()}`,
      timestamp: Date.now(),
      originalText: orig,
      humanizedText: humanized,
      tone: selectedTone,
      metricsBefore: mBefore,
      metricsAfter: mAfter
    };

    setHistory((prev) => {
      const updated = [entry, ...prev.slice(0, 19)];
      localStorage.setItem('rewrite_history', JSON.stringify(updated));
      return updated;
    });
  };

  // Run on initial mount
  useEffect(() => {
    handleTransform();
  }, []);

  // Handle Preset selection
  const handleSelectPreset = (preset) => {
    setSelectedPresetId(preset.id);
    setInputText(preset.aiText);
  };

  // Handle Quick Config presets
  const handleApplyQuickPreset = (type) => {
    if (type === 'balanced') {
      setConfig({
        humanizationStrength: 0.8,
        logicDensity: 0.75,
        synonymDepth: 0.65,
        perspectiveDensity: 0.6,
        clauseReordering: true
      });
    } else if (type === 'deep-human') {
      setConfig({
        humanizationStrength: 1.0,
        logicDensity: 0.9,
        synonymDepth: 0.85,
        perspectiveDensity: 0.85,
        clauseReordering: true
      });
    } else if (type === 'strict-grammar') {
      setConfig({
        humanizationStrength: 0.5,
        logicDensity: 0.6,
        synonymDepth: 0.4,
        perspectiveDensity: 0.4,
        clauseReordering: false
      });
    }
  };

  // Handle Sentence Alternative replacement
  const handleApplyAlternative = (index, newSentence) => {
    setSentenceTransformations((prev) => {
      const updated = [...prev];
      if (updated[index]) {
        updated[index] = { ...updated[index], humanized: newSentence };
      }
      const newFullText = updated.map(item => item.humanized).join(' ');
      setHumanizedText(newFullText);
      setMetricsAfter(DetectorMetrics.analyze(newFullText));
      return updated;
    });
  };

  const handleRestoreHistory = (item) => {
    setInputText(item.originalText);
    setHumanizedText(item.humanizedText);
    setTone(item.tone || 'academic');
    setMetricsBefore(item.metricsBefore);
    setMetricsAfter(item.metricsAfter);
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('rewrite_history');
  };

  return (
    <div className="app-layout">
      {/* Background radiant ambient glow */}
      <div className="ambient-glow glow-1" />
      <div className="ambient-glow glow-2" />
      <div className="ambient-glow glow-3" />

      <Navbar
        tone={tone}
        setTone={setTone}
        onReset={() => {
          setInputText('');
          setHumanizedText('');
          setSelectedPresetId(null);
        }}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenApiKeyModal={() => setIsApiKeyOpen(true)}
        hasApiKey={Boolean(apiKey)}
        activeEngine={activeEngine}
        setActiveEngine={setActiveEngine}
      />

      <main className="app-main-content">
        {/* Sliders & Configuration Control Panel */}
        <ControlsPanel
          config={config}
          setConfig={setConfig}
          onApplyQuickPreset={handleApplyQuickPreset}
        />

        {/* Dual Editor Grid: Input Layer & Output Layer */}
        <div className="editors-grid">
          <InputPanel
            inputText={inputText}
            setInputText={setInputText}
            onTransform={handleTransform}
            isProcessing={isProcessing}
            metricsBefore={metricsBefore}
            onSelectPreset={handleSelectPreset}
            selectedPresetId={selectedPresetId}
          />

          <OutputPanel
            originalText={inputText}
            humanizedText={humanizedText}
            setHumanizedText={setHumanizedText}
            stages={stages}
            sentenceTransformations={sentenceTransformations}
            onApplyAlternative={handleApplyAlternative}
            detectedCliches={detectedCliches}
            protectedTokenCount={protectedTokenCount}
            metricsAfter={metricsAfter}
            isProcessing={isProcessing}
          />
        </div>

        {/* Real-time Telemetry & AI Detection Diagnostics */}
        <MetricsDashboard
          metricsBefore={metricsBefore}
          metricsAfter={metricsAfter}
        />
      </main>

      {/* Modals */}
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onRestore={handleRestoreHistory}
        onClearHistory={handleClearHistory}
      />

      <ApiKeyModal
        isOpen={isApiKeyOpen}
        onClose={() => setIsApiKeyOpen(false)}
        apiKey={apiKey}
        setApiKey={setApiKey}
      />
    </div>
  );
}

export default App;
