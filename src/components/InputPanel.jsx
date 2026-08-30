import React, { useRef } from 'react';
import { SAMPLE_PRESETS } from '../engine/nlpConstants';
import { Upload, Clipboard, Trash2, ArrowRight, FileText, AlertTriangle, Sparkles } from 'lucide-react';

export const InputPanel = ({
  inputText,
  setInputText,
  onTransform,
  isProcessing,
  metricsBefore,
  onSelectPreset,
  selectedPresetId
}) => {
  const fileInputRef = useRef(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setInputText(text);
    } catch (err) {
      console.warn("Clipboard access denied", err);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        setInputText(content);
      }
    };
    reader.readAsText(file);
  };

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      onTransform();
    }
  };

  return (
    <div className="panel input-panel">
      <div className="panel-header">
        <div className="panel-title-group">
          <div className="panel-badge ai-badge">INPUT LAYER</div>
          <h2 className="panel-title">AI-Generated Source Text</h2>
        </div>
        <div className="panel-actions">
          <button
            type="button"
            className="action-btn"
            onClick={handlePaste}
            title="Paste from clipboard"
          >
            <Clipboard size={14} /> Paste
          </button>
          <button
            type="button"
            className="action-btn"
            onClick={() => fileInputRef.current?.click()}
            title="Upload .txt or .md file"
          >
            <Upload size={14} /> Upload
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".txt,.md,.text"
            style={{ display: 'none' }}
          />
          {inputText && (
            <button
              type="button"
              className="action-btn action-btn-danger"
              onClick={() => setInputText('')}
              title="Clear input"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Preset Pills */}
      <div className="presets-bar">
        <span className="preset-bar-label">Try Examples:</span>
        <div className="preset-pills-list">
          {SAMPLE_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`preset-pill ${selectedPresetId === p.id ? 'active' : ''}`}
              onClick={() => onSelectPreset(p)}
              title={p.expectedSummary}
            >
              <FileText size={12} />
              <span>{p.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Textarea */}
      <div className="textarea-wrapper">
        <textarea
          className="main-textarea input-textarea"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste AI-generated text here (e.g. from ChatGPT, Claude, Gemini, Copilot)... or pick one of the sample presets above..."
          rows={12}
        />

        {metricsBefore.clicheCount > 0 && (
          <div className="inline-alert">
            <AlertTriangle size={14} className="text-amber-400" />
            <span>
              Detected <strong>{metricsBefore.clicheCount} AI cliché phrases</strong> & robotic patterns in source.
            </span>
          </div>
        )}
      </div>

      {/* Footer / Transform Action */}
      <div className="panel-footer">
        <div className="stats-group">
          <span className="stat-pill">{metricsBefore.wordCount} words</span>
          <span className="stat-pill">{metricsBefore.charCount} characters</span>
          {metricsBefore.wordCount > 0 && (
            <span className={`stat-pill ${metricsBefore.aiLikelihood > 60 ? 'stat-warning' : 'stat-neutral'}`}>
              Estimated AI Score: {metricsBefore.aiLikelihood}%
            </span>
          )}
        </div>

        <button
          type="button"
          className="btn-transform"
          onClick={onTransform}
          disabled={!inputText.trim() || isProcessing}
        >
          {isProcessing ? (
            <>
              <div className="spinner" />
              <span>Synthesizing...</span>
            </>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Humanize Text</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
