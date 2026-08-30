import React, { useState } from 'react';
import { Copy, Check, Download, Volume2, Maximize2, Minimize2, Eye, GitCompare, GitBranch, ListTree, Zap } from 'lucide-react';
import { DiffViewer } from './DiffViewer';
import { PipelineVisualizer } from './PipelineVisualizer';
import { SentenceInspector } from './SentenceInspector';
import { ClicheHunter } from './ClicheHunter';

export const OutputPanel = ({
  originalText,
  humanizedText,
  setHumanizedText,
  stages,
  sentenceTransformations,
  onApplyAlternative,
  detectedCliches,
  protectedTokenCount,
  metricsAfter,
  isProcessing
}) => {
  const [activeTab, setActiveTab] = useState('clean'); // 'clean' | 'diff' | 'inspector' | 'pipeline' | 'cliches'
  const [copied, setCopied] = useState(false);
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleCopy = async () => {
    if (!humanizedText) return;
    await navigator.clipboard.writeText(humanizedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (format = 'txt') => {
    if (!humanizedText) return;
    const blob = new Blob([humanizedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `humanized-text-${Date.now()}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleTextToSpeech = () => {
    if (!window.speechSynthesis || !humanizedText) return;
    if (isPlayingSpeech) {
      window.speechSynthesis.cancel();
      setIsPlayingSpeech(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(humanizedText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsPlayingSpeech(false);
    utterance.onerror = () => setIsPlayingSpeech(false);
    window.speechSynthesis.speak(utterance);
    setIsPlayingSpeech(true);
  };

  return (
    <div className={`panel output-panel ${isFullscreen ? 'fullscreen-panel' : ''}`}>
      <div className="panel-header">
        <div className="panel-title-group">
          <div className="panel-badge human-badge">OUTPUT LAYER</div>
          <h2 className="panel-title">Human-Authored Revised Output</h2>
        </div>

        <div className="panel-actions">
          <button
            type="button"
            className="action-btn"
            onClick={handleTextToSpeech}
            disabled={!humanizedText}
            title={isPlayingSpeech ? "Stop Audio" : "Listen to Human Cadence"}
          >
            <Volume2 size={14} className={isPlayingSpeech ? "text-amber-400 animate-pulse" : ""} />
            <span>{isPlayingSpeech ? "Stop" : "Listen"}</span>
          </button>

          <button
            type="button"
            className="action-btn"
            onClick={() => handleDownload('md')}
            disabled={!humanizedText}
            title="Download as Markdown"
          >
            <Download size={14} /> <span>Export</span>
          </button>

          <button
            type="button"
            className={`action-btn ${copied ? 'action-btn-success' : ''}`}
            onClick={handleCopy}
            disabled={!humanizedText}
            title="Copy humanized text"
          >
            {copied ? (
              <>
                <Check size={14} /> <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={14} /> <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="action-btn"
            onClick={() => setIsFullscreen(!isFullscreen)}
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* View Tabs */}
      <div className="output-tabs-bar">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'clean' ? 'active' : ''}`}
          onClick={() => setActiveTab('clean')}
        >
          <Eye size={13} /> Clean Text
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'diff' ? 'active' : ''}`}
          onClick={() => setActiveTab('diff')}
        >
          <GitCompare size={13} /> Side-by-Side Diff
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'inspector' ? 'active' : ''}`}
          onClick={() => setActiveTab('inspector')}
        >
          <ListTree size={13} /> Sentence Explorer
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'pipeline' ? 'active' : ''}`}
          onClick={() => setActiveTab('pipeline')}
        >
          <GitBranch size={13} /> 5-Layer Pipeline
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'cliches' ? 'active' : ''}`}
          onClick={() => setActiveTab('cliches')}
        >
          <Zap size={13} /> Cliché Neutralizer ({detectedCliches?.length || 0})
        </button>
      </div>

      {/* Tab Body */}
      <div className="output-tab-body">
        {isProcessing ? (
          <div className="output-loading-state">
            <div className="spinner-large" />
            <h3>Transforming AI Syntax & Cadence...</h3>
            <p>Applying anchor locking, reasoning transitions, burstiness variation & plagiarism reduction</p>
          </div>
        ) : !humanizedText ? (
          <div className="output-empty-state">
            <div className="empty-icon-circle">
              <Eye size={28} className="text-zinc-500" />
            </div>
            <h3>Awaiting Input</h3>
            <p>Click "Humanize Text" to generate the revised human-authored output.</p>
          </div>
        ) : (
          <>
            {activeTab === 'clean' && (
              <textarea
                className="main-textarea output-textarea"
                value={humanizedText}
                onChange={(e) => setHumanizedText(e.target.value)}
                rows={12}
                placeholder="Humanized text will appear here..."
              />
            )}

            {activeTab === 'diff' && (
              <DiffViewer originalText={originalText} humanizedText={humanizedText} />
            )}

            {activeTab === 'inspector' && (
              <SentenceInspector
                sentenceTransformations={sentenceTransformations}
                onApplyAlternative={onApplyAlternative}
              />
            )}

            {activeTab === 'pipeline' && (
              <PipelineVisualizer stages={stages} />
            )}

            {activeTab === 'cliches' && (
              <ClicheHunter
                detectedCliches={detectedCliches}
                protectedTokenCount={protectedTokenCount}
              />
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <div className="panel-footer">
        <div className="stats-group">
          <span className="stat-pill">{metricsAfter.wordCount} words</span>
          <span className="stat-pill">{metricsAfter.charCount} characters</span>
          {metricsAfter.wordCount > 0 && (
            <span className="stat-pill stat-success">
              Human Authenticity: {metricsAfter.humanAuthenticity}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
