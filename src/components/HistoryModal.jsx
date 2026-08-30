import React from 'react';
import { X, History, Trash2, ArrowRight, RotateCcw } from 'lucide-react';

export const HistoryModal = ({ isOpen, onClose, history, onRestore, onClearHistory }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <History size={18} className="text-violet-400" />
            <h3 className="modal-title">Transformation History</h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {history && history.length > 0 ? (
            <div className="history-items-list">
              {history.map((item) => (
                <div key={item.id} className="history-card">
                  <div className="history-card-header">
                    <span className="history-date">
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {item.tone}
                    </span>
                    <span className="history-score-pill">
                      AI Likelihood: {item.metricsAfter?.aiLikelihood}%
                    </span>
                  </div>

                  <div className="history-snippets-grid">
                    <div className="snippet-col">
                      <span className="snippet-label">Original:</span>
                      <p className="snippet-text">{item.originalText.slice(0, 140)}...</p>
                    </div>
                    <div className="snippet-col">
                      <span className="snippet-label">Humanized:</span>
                      <p className="snippet-text snippet-humanized">{item.humanizedText.slice(0, 140)}...</p>
                    </div>
                  </div>

                  <div className="history-card-footer">
                    <button
                      type="button"
                      className="btn-restore"
                      onClick={() => {
                        onRestore(item);
                        onClose();
                      }}
                    >
                      <RotateCcw size={13} /> Restore this version
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="history-empty">
              <History size={36} className="text-zinc-600 mb-2" />
              <p>No transformation history recorded yet.</p>
            </div>
          )}
        </div>

        {history && history.length > 0 && (
          <div className="modal-footer">
            <button
              type="button"
              className="btn-clear-history"
              onClick={onClearHistory}
            >
              <Trash2 size={14} /> Clear All History
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
