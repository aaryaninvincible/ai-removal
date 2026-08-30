import React, { useState } from 'react';
import { Layers, ShieldCheck, Zap, GitBranch, ArrowDown, Check, Eye } from 'lucide-react';

export const PipelineVisualizer = ({ stages }) => {
  const [activeStageId, setActiveStageId] = useState(stages?.[0]?.id || 'input');

  if (!stages || stages.length === 0) {
    return (
      <div className="pipeline-empty">
        <p>No pipeline telemetry available yet. Run a transformation to inspect the 5-layer workflow.</p>
      </div>
    );
  }

  const activeStage = stages.find(s => s.id === activeStageId) || stages[0];

  const getStageIcon = (id) => {
    switch (id) {
      case 'input': return <Layers size={16} className="text-blue-400" />;
      case 'grammar': return <ShieldCheck size={16} className="text-emerald-400" />;
      case 'humanizer_cliches': return <Zap size={16} className="text-amber-400" />;
      case 'logic': return <GitBranch size={16} className="text-cyan-400" />;
      case 'output': return <Check size={16} className="text-violet-400" />;
      default: return <Layers size={16} />;
    }
  };

  return (
    <div className="pipeline-visualizer">
      <div className="pipeline-steps-nav">
        {stages.map((stage, idx) => {
          const isActive = stage.id === activeStageId;
          return (
            <React.Fragment key={stage.id}>
              <button
                type="button"
                className={`pipeline-step-card ${isActive ? 'active' : ''}`}
                onClick={() => setActiveStageId(stage.id)}
              >
                <div className="step-num-icon">
                  {getStageIcon(stage.id)}
                  <span className="step-index">Step {idx + 1}</span>
                </div>
                <div className="step-details">
                  <div className="step-title">{stage.title}</div>
                  <div className="step-badge-text">{stage.badge}</div>
                </div>
              </button>
              {idx < stages.length - 1 && (
                <div className="pipeline-connector-line">
                  <ArrowDown size={14} className="connector-arrow" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Stage Inspection Preview */}
      <div className="stage-inspection-card">
        <div className="inspection-header">
          <div>
            <div className="inspection-badge">LAYER TELEMETRY</div>
            <h3 className="inspection-title">{activeStage.title}</h3>
            <p className="inspection-subtitle">{activeStage.subtitle}</p>
          </div>
          <span className="stage-status-pill">Active Snapshot</span>
        </div>

        <div className="inspection-text-wrapper">
          <pre className="inspection-pre">{activeStage.text}</pre>
        </div>
      </div>
    </div>
  );
};
