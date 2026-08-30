import React from 'react';
import * as Diff from 'diff';
import { CheckCircle, AlertCircle, Plus, Minus } from 'lucide-react';

export const DiffViewer = ({ originalText, humanizedText }) => {
  if (!originalText || !humanizedText) {
    return (
      <div className="diff-empty-state">
        <AlertCircle size={24} className="text-zinc-500" />
        <p>Run humanization to view side-by-side semantic differences.</p>
      </div>
    );
  }

  const wordDiff = Diff.diffWords(originalText, humanizedText);

  return (
    <div className="diff-container">
      <div className="diff-legend">
        <div className="legend-item">
          <span className="diff-tag diff-removed"><Minus size={12} /> Removed / Replaced AI Trope</span>
        </div>
        <div className="legend-item">
          <span className="diff-tag diff-added"><Plus size={12} /> Injected Reasoning & Natural Phrasing</span>
        </div>
        <div className="legend-item">
          <span className="diff-tag diff-unchanged"><CheckCircle size={12} /> Preserved Core Fact / Grammar Anchor</span>
        </div>
      </div>

      <div className="diff-content-box">
        {wordDiff.map((part, index) => {
          if (part.added) {
            return (
              <span key={index} className="diff-word-added">
                {part.value}
              </span>
            );
          }
          if (part.removed) {
            return (
              <span key={index} className="diff-word-removed" title="AI Trope / Generic Phrasing Removed">
                {part.value}
              </span>
            );
          }
          return <span key={index} className="diff-word-unchanged">{part.value}</span>;
        })}
      </div>
    </div>
  );
};
