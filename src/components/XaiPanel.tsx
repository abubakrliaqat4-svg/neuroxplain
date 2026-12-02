import React, { useState } from 'react';
import { XaiExplanation, XaiMethod } from '../types';
import { BrainCircuit, Sparkles, Layers, Zap, CheckCircle2, Columns } from 'lucide-react';

interface XaiPanelProps {
  explanations: Record<XaiMethod, XaiExplanation>;
  activeMethod: XaiMethod;
  onMethodChange: (method: XaiMethod) => void;
  isCompareMode: boolean;
  onToggleCompare: () => void;
}

export const XaiPanel: React.FC<XaiPanelProps> = ({
  explanations,
  activeMethod,
  onMethodChange,
  isCompareMode,
  onToggleCompare,
}) => {
  const currentExp = explanations[activeMethod] || explanations.SHAP;

  const methods: { id: XaiMethod; label: string; color: string; desc: string }[] = [
    {
      id: 'SHAP',
      label: 'SHAP (Shapley Additive)',
      color: 'var(--color-xai-shap)',
      desc: 'Game-theoretic feature attribution across temporal windows and frequency bands.',
    },
    {
      id: 'Grad-CAM',
      label: 'Grad-CAM (Gradient Activation)',
      color: 'var(--color-xai-gradcam)',
      desc: 'Gradient-weighted convolutional layer feature map activations.',
    },
    {
      id: 'LIME',
      label: 'LIME (Local Interpretable)',
      color: 'var(--color-xai-lime)',
      desc: 'Local surrogate linear perturbation model around the sample point.',
    },
  ];

  return (
    <div
      className="p-5 rounded-xl border flex flex-col gap-4"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
          <div>
            <h3 className="text-sm font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
              Explainable AI (XAI) Multi-Method Layer
            </h3>
            <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              Model Decision Rationale & Feature Attribution
            </span>
          </div>
        </div>

        {/* Compare All 3 Toggle */}
        <button
          onClick={onToggleCompare}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
            isCompareMode
              ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-2xs'
              : 'bg-[var(--color-surface-alt)] text-[var(--color-primary)] border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
          }`}
        >
          <Columns className="w-3.5 h-3.5" />
          <span>{isCompareMode ? 'Exit Comparison' : 'Compare All 3 Methods'}</span>
        </button>
      </div>

      {/* Segmented Method Tabs */}
      {!isCompareMode && (
        <div className="grid grid-cols-3 gap-2">
          {methods.map((m) => {
            const isActive = activeMethod === m.id;
            return (
              <button
                key={m.id}
                onClick={() => onMethodChange(m.id)}
                className={`p-2.5 rounded-lg border text-left transition-all ${
                  isActive ? 'ring-2 shadow-2xs' : 'hover:border-[var(--color-border-strong)] opacity-80'
                }`}
                style={{
                  backgroundColor: isActive ? 'var(--color-surface-alt)' : 'var(--color-surface)',
                  borderColor: isActive ? m.color : 'var(--color-border)',
                  color: 'var(--color-text-primary)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono-clinical" style={{ color: m.color }}>
                    {m.id}
                  </span>
                  {isActive && <CheckCircle2 className="w-3.5 h-3.5" style={{ color: m.color }} />}
                </div>
                <p className="text-[10px] mt-1 line-clamp-1" style={{ color: 'var(--color-text-muted)' }}>
                  {m.desc}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* Single Method Explanation Detail */}
      {!isCompareMode && currentExp && (
        <div className="space-y-4 pt-1">
          {/* Natural Language Rationale Box */}
          <div
            className="p-3.5 rounded-lg border leading-relaxed text-xs space-y-1.5"
            style={{
              backgroundColor: 'var(--color-primary-tint)',
              borderColor: 'var(--color-primary)',
              color: 'var(--color-text-primary)',
            }}
          >
            <div className="flex items-center gap-1.5 font-bold" style={{ color: 'var(--color-primary)' }}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>{activeMethod} Natural Language Rationale:</span>
            </div>
            <p className="text-xs">{currentExp.naturalLanguageSummary}</p>
          </div>

          {/* Top Feature Attributions */}
          <div className="space-y-2">
            <span className="text-xs font-semibold block" style={{ color: 'var(--color-text-secondary)' }}>
              Top Attributed Temporal & Frequency Features ({activeMethod}):
            </span>

            <div className="space-y-2">
              {currentExp.topFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg border flex items-center justify-between text-xs"
                  style={{
                    backgroundColor: 'var(--color-surface-alt)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <div className="space-y-0.5">
                    <span className="font-semibold block" style={{ color: 'var(--color-text-primary)' }}>
                      {feat.feature}
                    </span>
                    <span className="text-[10px] font-mono-clinical" style={{ color: 'var(--color-text-muted)' }}>
                      Window: {feat.timeRange}
                    </span>
                  </div>

                  <div className="text-right font-mono-clinical">
                    <span className="font-bold text-xs" style={{ color: 'var(--color-primary)' }}>
                      +{(feat.weight * 100).toFixed(1)}%
                    </span>
                    <span className="block text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                      Weight
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Method Metadata Footer */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t font-mono-clinical text-xs" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center justify-between p-2 rounded-md border" style={{ backgroundColor: 'var(--color-surface-alt)', borderColor: 'var(--color-border)' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Faithfulness (AOPC):</span>
              <span className="font-bold" style={{ color: 'var(--color-primary)' }}>
                {(currentExp.faithfulnessScore * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-md border" style={{ backgroundColor: 'var(--color-surface-alt)', borderColor: 'var(--color-border)' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Computation Latency:</span>
              <span className="font-bold" style={{ color: 'var(--color-text-primary)' }}>
                {currentExp.computeTimeMs} ms
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Compare All 3 Side-by-Side Mode */}
      {isCompareMode && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          {methods.map((m) => {
            const exp = explanations[m.id];
            if (!exp) return null;

            return (
              <div
                key={m.id}
                className="p-3.5 rounded-lg border space-y-3"
                style={{
                  backgroundColor: 'var(--color-surface-alt)',
                  borderColor: m.color,
                }}
              >
                <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="font-bold text-xs font-mono-clinical" style={{ color: m.color }}>
                    {m.id}
                  </span>
                  <span className="text-[10px] font-mono-clinical font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                    {exp.computeTimeMs}ms
                  </span>
                </div>

                <p className="text-[11px] leading-relaxed line-clamp-4" style={{ color: 'var(--color-text-primary)' }}>
                  {exp.naturalLanguageSummary}
                </p>

                <div className="space-y-1.5 pt-1 border-t" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-[10px] font-bold text-[var(--color-text-muted)] block uppercase">
                    Primary Driver:
                  </span>
                  <div className="p-1.5 rounded-md border text-[11px] font-mono-clinical" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                    {exp.topFeatures[0]?.feature || 'N/A'}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono-clinical pt-1">
                  <span style={{ color: 'var(--color-text-muted)' }}>Faithfulness:</span>
                  <span className="font-bold" style={{ color: m.color }}>
                    {(exp.faithfulnessScore * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
