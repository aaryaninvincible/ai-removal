import React from 'react';
import { AlertCircle, CheckCircle2, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

export const ClicheHunter = ({ detectedCliches, protectedTokenCount }) => {
  return (
    <div className="cliche-hunter-panel">
      <div className="hunter-summary-row">
        <div className="hunter-summary-card card-danger">
          <div className="summary-icon-box bg-rose-950/40 text-rose-400">
            <Zap size={20} />
          </div>
          <div>
            <div className="summary-val">{detectedCliches?.length || 0}</div>
            <div className="summary-sub">AI Clichés & Tropes Neutralized</div>
          </div>
        </div>

        <div className="hunter-summary-card card-success">
          <div className="summary-icon-box bg-emerald-950/40 text-emerald-400">
            <ShieldCheck size={20} />
          </div>
          <div>
            <div className="summary-val">{protectedTokenCount || 0}</div>
            <div className="summary-sub">Technical Anchors Preserved</div>
          </div>
        </div>
      </div>

      <div className="cliche-table-container">
        <h4 className="table-heading">Detected AI Vocabulary & Humanized Substitutions</h4>
        {detectedCliches && detectedCliches.length > 0 ? (
          <div className="cliche-list-grid">
            {detectedCliches.map((item, idx) => (
              <div key={idx} className="cliche-row-card">
                <div className="cliche-source">
                  <span className="cliche-badge badge-red">AI Trope</span>
                  <span className="cliche-term">"{item.original || item.phrase}"</span>
                </div>
                <ArrowRight size={14} className="cliche-arrow" />
                <div className="cliche-target">
                  <span className="cliche-badge badge-green">Human Alternative</span>
                  <span className="cliche-replacement">"{item.replacement || item.suggestion}"</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="cliche-empty-state">
            <CheckCircle2 size={32} className="text-emerald-400" />
            <p>No generic AI tropes detected in this sample! Writing is cleanly grounded.</p>
          </div>
        )}
      </div>
    </div>
  );
};
