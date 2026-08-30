import React from 'react';
import { ShieldCheck, Activity, BarChart3, TrendingDown, BookOpen, AlertOctagon, Sparkles } from 'lucide-react';

export const MetricsDashboard = ({ metricsBefore, metricsAfter }) => {
  if (!metricsAfter || metricsAfter.wordCount === 0) {
    return null;
  }

  const aiReduction = Math.max(0, metricsBefore.aiLikelihood - metricsAfter.aiLikelihood);
  const burstinessIncrease = Math.max(0, Math.round((metricsAfter.burstiness - metricsBefore.burstiness) * 10) / 10);

  return (
    <div className="metrics-dashboard-card">
      <div className="dashboard-header">
        <div className="dash-title-group">
          <Activity size={18} className="text-violet-400" />
          <h3 className="dash-title">Authenticity & AI-Detection Telemetry</h3>
        </div>
        <div className="ai-drop-badge">
          <TrendingDown size={14} />
          <span>AI Detection Likelihood reduced by -{aiReduction}%</span>
        </div>
      </div>

      <div className="metrics-grid">
        {/* Metric 1: AI Likelihood Meter */}
        <div className="metric-box">
          <div className="metric-top-row">
            <span className="metric-name">AI Detection Probability</span>
            <span className={`metric-tag ${metricsAfter.aiLikelihood < 20 ? 'tag-green' : 'tag-amber'}`}>
              {metricsAfter.aiLikelihood < 20 ? 'Passed (Human Authored)' : 'Moderate'}
            </span>
          </div>
          <div className="metric-score-row">
            <div className="score-before">{metricsBefore.aiLikelihood}% <span className="score-label">Orig</span></div>
            <span className="score-arrow">➔</span>
            <div className="score-after text-emerald-400">{metricsAfter.aiLikelihood}% <span className="score-label">Humanized</span></div>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill fill-emerald"
              style={{ width: `${Math.max(5, 100 - metricsAfter.aiLikelihood)}%` }}
            />
          </div>
        </div>

        {/* Metric 2: Burstiness / Rhythm Variation */}
        <div className="metric-box">
          <div className="metric-top-row">
            <span className="metric-name">Burstiness (Sentence Rhythm)</span>
            <span className="metric-tag tag-blue">
              {metricsAfter.burstiness > 5 ? 'High Dynamic Range' : 'Standard'}
            </span>
          </div>
          <div className="metric-score-row">
            <div className="score-before">{metricsBefore.burstiness}σ</div>
            <span className="score-arrow">➔</span>
            <div className="score-after text-cyan-400">{metricsAfter.burstiness}σ</div>
          </div>
          <p className="metric-desc">
            {burstinessIncrease > 0 ? `+${burstinessIncrease}σ rhythm variation introduced` : 'Natural sentence pacing'}
          </p>
        </div>

        {/* Metric 3: Perplexity & Vocabulary Diversity */}
        <div className="metric-box">
          <div className="metric-top-row">
            <span className="metric-name">Vocabulary Type-Token Ratio</span>
            <span className="metric-tag tag-violet">Lexical Richness</span>
          </div>
          <div className="metric-score-row">
            <div className="score-before">{metricsBefore.typeTokenRatio}%</div>
            <span className="score-arrow">➔</span>
            <div className="score-after text-violet-400">{metricsAfter.typeTokenRatio}%</div>
          </div>
          <p className="metric-desc">Contextual synonym variation applied</p>
        </div>

        {/* Metric 4: Plagiarism & Originality Index */}
        <div className="metric-box">
          <div className="metric-top-row">
            <span className="metric-name">Plagiarism Risk Index</span>
            <span className={`metric-tag ${metricsAfter.plagiarismRisk < 25 ? 'tag-green' : 'tag-neutral'}`}>
              {metricsAfter.plagiarismRisk < 25 ? 'Extremely Low Risk' : 'Standard'}
            </span>
          </div>
          <div className="metric-score-row">
            <div className="score-before">{metricsBefore.plagiarismRisk}%</div>
            <span className="score-arrow">➔</span>
            <div className="score-after text-emerald-400">{metricsAfter.plagiarismRisk}%</div>
          </div>
          <p className="metric-desc">Clause inversion & author perspectives protect originality</p>
        </div>
      </div>

      <div className="dashboard-footer-stats">
        <div className="footer-stat-item">
          <BookOpen size={14} className="text-zinc-400" />
          <span>Flesch-Kincaid Level: <strong>{metricsAfter.gradeLevel}</strong></span>
        </div>
        <div className="footer-stat-item">
          <BarChart3 size={14} className="text-zinc-400" />
          <span>Average Sentence Length: <strong>{metricsAfter.avgSentenceLength} words</strong></span>
        </div>
        <div className="footer-stat-item">
          <ShieldCheck size={14} className="text-emerald-400" />
          <span>Human Authenticity Score: <strong>{metricsAfter.humanAuthenticity}%</strong></span>
        </div>
      </div>
    </div>
  );
};
