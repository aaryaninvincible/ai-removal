import React, { useState } from 'react';
import { Check, Sparkles, RefreshCw, ArrowRight, CornerDownRight } from 'lucide-react';

export const SentenceInspector = ({ sentenceTransformations, onApplyAlternative }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!sentenceTransformations || sentenceTransformations.length === 0) {
    return (
      <div className="inspector-empty">
        <p>No sentence decomposition available. Execute humanization to inspect individual clause variations.</p>
      </div>
    );
  }

  const currentItem = sentenceTransformations[selectedIdx] || sentenceTransformations[0];

  return (
    <div className="sentence-inspector-grid">
      {/* Left Column: Sentences List */}
      <div className="sentences-list-panel">
        <div className="sentences-panel-header">
          <span className="panel-tag">CLAUSE MAPPING ({sentenceTransformations.length} Segments)</span>
          <span className="hint-text">Click a sentence to explore alternatives</span>
        </div>

        <div className="sentences-scrollable">
          {sentenceTransformations.map((item, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={idx}
                type="button"
                className={`sentence-item-card ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedIdx(idx)}
              >
                <div className="sentence-idx-badge">#{idx + 1}</div>
                <div className="sentence-text-preview">
                  <div className="sentence-original-preview">
                    <span className="source-label">Source:</span> "{item.original}"
                  </div>
                  <div className="sentence-humanized-preview">
                    <span className="target-label">Humanized:</span> "{item.humanized}"
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Deep Inspector & Alternative Explorer */}
      <div className="sentence-detail-panel">
        <div className="detail-header">
          <span className="detail-badge">INSPECTION • SENTENCE #{selectedIdx + 1}</span>
          <h4 className="detail-title">Alternative Variations</h4>
        </div>

        <div className="current-mapping-box">
          <div className="mapping-row">
            <span className="mapping-label">Original AI Segment:</span>
            <p className="mapping-text mapping-orig">{currentItem.original}</p>
          </div>
          <div className="mapping-divider">
            <CornerDownRight size={16} className="text-violet-400" />
          </div>
          <div className="mapping-row">
            <span className="mapping-label">Current Active Output:</span>
            <p className="mapping-text mapping-active">{currentItem.humanized}</p>
          </div>
        </div>

        <div className="alternatives-section">
          <h5 className="alts-heading">
            <Sparkles size={14} className="text-amber-400" />
            Select an Alternative Style:
          </h5>
          <div className="alts-list">
            {currentItem.alternatives?.map((alt, altIdx) => {
              const isCurrent = alt.trim() === currentItem.humanized.trim();
              const altLabels = ['Empirical / Academic', 'Critical / Investigative', 'Practical / Impact'];

              return (
                <div key={altIdx} className={`alt-card ${isCurrent ? 'active' : ''}`}>
                  <div className="alt-card-header">
                    <span className="alt-label">{altLabels[altIdx] || `Variation ${altIdx + 1}`}</span>
                    {isCurrent ? (
                      <span className="current-pill"><Check size={12} /> Active</span>
                    ) : (
                      <button
                        type="button"
                        className="btn-use-alt"
                        onClick={() => onApplyAlternative(selectedIdx, alt)}
                      >
                        Apply this variation
                      </button>
                    )}
                  </div>
                  <p className="alt-text">{alt}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
