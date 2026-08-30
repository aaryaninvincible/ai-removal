import React from 'react';
import { Sliders, Zap, Shield, GitFork, MessageSquareQuote, Shuffle } from 'lucide-react';

export const ControlsPanel = ({ config, setConfig, onApplyQuickPreset }) => {
  const handleChange = (key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="controls-card">
      <div className="controls-header">
        <div className="controls-title">
          <Sliders size={18} className="text-violet-400" />
          <span>Synthesis & Logic Configuration</span>
        </div>
        <div className="quick-presets-group">
          <button
            type="button"
            className="preset-btn"
            onClick={() => onApplyQuickPreset('balanced')}
            title="Balanced humanization for all general writing"
          >
            Balanced
          </button>
          <button
            type="button"
            className="preset-btn"
            onClick={() => onApplyQuickPreset('deep-human')}
            title="Maximum burstiness, high perspective injection, deep logic"
          >
            Max Authenticity
          </button>
          <button
            type="button"
            className="preset-btn"
            onClick={() => onApplyQuickPreset('strict-grammar')}
            title="Minimal rephrasing with high anchor protection"
          >
            Strict Grammar Lock
          </button>
        </div>
      </div>

      <div className="controls-grid">
        {/* Slider 1: Humanization Strength */}
        <div className="control-item">
          <div className="control-label-row">
            <span className="control-label">
              <Zap size={14} className="control-icon icon-amber" />
              Humanization & Cadence Variation
            </span>
            <span className="control-value">{Math.round(config.humanizationStrength * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={config.humanizationStrength}
            onChange={(e) => handleChange('humanizationStrength', parseFloat(e.target.value))}
            className="slider slider-amber"
          />
          <span className="control-hint">Varies sentence lengths (burstiness) & purges AI clichés</span>
        </div>

        {/* Slider 2: Logic & Reasoning Density */}
        <div className="control-item">
          <div className="control-label-row">
            <span className="control-label">
              <GitFork size={14} className="control-icon icon-cyan" />
              Logic & Reasoning Density
            </span>
            <span className="control-value">{Math.round(config.logicDensity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={config.logicDensity}
            onChange={(e) => handleChange('logicDensity', parseFloat(e.target.value))}
            className="slider slider-cyan"
          />
          <span className="control-hint">Injects causal, contrastive & deliberate connectors</span>
        </div>

        {/* Slider 3: Synonym Depth & Plagiarism Shield */}
        <div className="control-item">
          <div className="control-label-row">
            <span className="control-label">
              <Shield size={14} className="control-icon icon-emerald" />
              Synonym Depth (Anti-Plagiarism)
            </span>
            <span className="control-value">{Math.round(config.synonymDepth * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={config.synonymDepth}
            onChange={(e) => handleChange('synonymDepth', parseFloat(e.target.value))}
            className="slider slider-emerald"
          />
          <span className="control-hint">Substitutes contextual synonyms while locking tech terms</span>
        </div>

        {/* Slider 4: Author's Perspective Frequency */}
        <div className="control-item">
          <div className="control-label-row">
            <span className="control-label">
              <MessageSquareQuote size={14} className="control-icon icon-violet" />
              Author's Perspective Density
            </span>
            <span className="control-value">{Math.round(config.perspectiveDensity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={config.perspectiveDensity}
            onChange={(e) => handleChange('perspectiveDensity', parseFloat(e.target.value))}
            className="slider slider-violet"
          />
          <span className="control-hint">Adds authoritative observational markers ("Our findings indicate...")</span>
        </div>
      </div>

      <div className="controls-footer">
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={config.clauseReordering}
            onChange={(e) => handleChange('clauseReordering', e.target.checked)}
            className="toggle-checkbox"
          />
          <span className="toggle-text">
            <Shuffle size={14} className="inline-icon" />
            Enable Natural Clause Inversion (Reorders clauses without altering core semantic meaning)
          </span>
        </label>
      </div>
    </div>
  );
};
