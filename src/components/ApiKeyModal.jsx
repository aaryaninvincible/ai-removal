import React, { useState } from 'react';
import { X, Key, Check, ShieldAlert, Sparkles, ExternalLink } from 'lucide-react';

export const ApiKeyModal = ({ isOpen, onClose, apiKey, setApiKey }) => {
  const [tempKey, setTempKey] = useState(apiKey || '');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setApiKey(tempKey.trim());
    localStorage.setItem('gemini_api_key', tempKey.trim());
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <Key size={18} className="text-violet-400" />
            <h3 className="modal-title">Neural Engine API Settings (Optional)</h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-description">
            The app includes a fully functional, zero-latency <strong>5-Layer Deterministic NLP Engine</strong> that runs directly inside your browser without any external APIs.
          </p>
          <p className="modal-description">
            If you wish to additionally enable <strong>Deep Neural Synthesis (Gemini 2.5 Flash)</strong> for complex multi-page synthesis, you can provide your Google AI Studio API key below:
          </p>

          <div className="input-group">
            <label className="input-label">Gemini API Key</label>
            <input
              type="password"
              className="key-input"
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              placeholder="AIzaSy..."
            />
          </div>

          <div className="info-box">
            <ShieldAlert size={16} className="text-emerald-400" />
            <span>Your API key is stored locally in your browser's localStorage and never transmitted elsewhere.</span>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn-primary" onClick={handleSave}>
            {saved ? (
              <>
                <Check size={14} /> Saved!
              </>
            ) : (
              <>
                <Sparkles size={14} /> Save API Key
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
