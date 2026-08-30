import React from 'react';
import { Sparkles, ShieldCheck, History, Key, RefreshCw, Cpu, BookOpen, Layers } from 'lucide-react';

export const Navbar = ({
  tone,
  setTone,
  onReset,
  onOpenHistory,
  onOpenApiKeyModal,
  hasApiKey,
  activeEngine,
  setActiveEngine
}) => {
  const tones = [
    { id: 'academic', label: 'Academic & Research', desc: 'Hypothesis-driven, empirical, formal perspective markers' },
    { id: 'investigative', label: 'Investigative & Critical', desc: 'Empirical scrutiny, nuanced questioning, fact-grounded' },
    { id: 'executive', label: 'Executive & Strategic', desc: 'High-impact, concise operational takeaways' },
    { id: 'narrative', label: 'Narrative & Conversational', desc: 'Fluid cadence, relatable real-world grounding' }
  ];

  return (
    <header className="app-navbar">
      <div className="nav-container">
        <div className="brand-group">
          <div className="brand-icon-wrapper">
            <Sparkles className="brand-icon" />
          </div>
          <div>
            <div className="brand-title-row">
              <h1 className="brand-title">HumanizeAI<span className="brand-accent">.studio</span></h1>
              <span className="badge-pro">NLP 5-LAYER ENGINE</span>
            </div>
            <p className="brand-subtitle">Natural Human Style & Reasoning Rewriter</p>
          </div>
        </div>

        {/* Tone Presets Selector */}
        <div className="tone-selector-container">
          <span className="tone-label"><BookOpen size={14} /> Voice Tone:</span>
          <div className="tone-pills">
            {tones.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tone-pill ${tone === t.id ? 'active' : ''}`}
                onClick={() => setTone(t.id)}
                title={t.desc}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Engine Switch & Actions */}
        <div className="nav-actions">
          <div className="engine-toggle-group">
            <button
              type="button"
              className={`engine-btn ${activeEngine === 'local' ? 'active' : ''}`}
              onClick={() => setActiveEngine('local')}
              title="Instant client-side 5-layer deterministic NLP engine"
            >
              <Cpu size={14} /> Built-in NLP
            </button>
            <button
              type="button"
              className={`engine-btn ${activeEngine === 'gemini' ? 'active' : ''}`}
              onClick={() => setActiveEngine('gemini')}
              title="Neural LLM Synthesis (Gemini 2.5 Flash)"
            >
              <Sparkles size={14} /> Neural AI {hasApiKey ? '●' : ''}
            </button>
          </div>

          <button
            type="button"
            className="nav-icon-btn"
            onClick={onOpenApiKeyModal}
            title="Configure Neural API Key"
          >
            <Key size={16} />
            <span className="btn-text">API Key</span>
          </button>

          <button
            type="button"
            className="nav-icon-btn"
            onClick={onOpenHistory}
            title="View Rewrite History"
          >
            <History size={16} />
            <span className="btn-text">History</span>
          </button>
        </div>
      </div>
    </header>
  );
};
