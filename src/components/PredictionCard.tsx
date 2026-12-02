import React from 'react';
import { DiagnosticClass, ClassProbabilities } from '../types';
import { ShieldAlert, CheckCircle, Brain, AlertCircle } from 'lucide-react';

interface PredictionCardProps {
  label: DiagnosticClass;
  confidence: number;
  probabilities: ClassProbabilities;
}

export const PredictionCard: React.FC<PredictionCardProps> = ({
  label,
  confidence,
  probabilities,
}) => {
  const getStatusConfig = (cls: DiagnosticClass) => {
    switch (cls) {
      case 'Normal':
        return {
          bg: 'var(--color-status-normal-bg)',
          color: 'var(--color-status-normal)',
          border: 'var(--color-status-normal)',
          icon: CheckCircle,
          description: 'Physiological background EEG rhythm within normal limits. No epileptiform discharges or pathological slowing detected.',
        };
      case 'Epileptic':
        return {
          bg: 'var(--color-status-epileptic-bg)',
          color: 'var(--color-status-epileptic)',
          border: 'var(--color-status-epileptic)',
          icon: ShieldAlert,
          description: 'High-confidence detection of paroxysmal epileptiform activity (3Hz spike-and-slow-wave burst morphology).',
        };
      case "Alzheimer's":
        return {
          bg: 'var(--color-status-alzheimers-bg)',
          color: 'var(--color-status-alzheimers)',
          border: 'var(--color-status-alzheimers)',
          icon: Brain,
          description: 'Significant background power spectral shift towards theta/delta frequency slowing and posterior alpha attenuation.',
        };
      default:
        return {
          bg: 'var(--color-surface-alt)',
          color: 'var(--color-text-secondary)',
          border: 'var(--color-border)',
          icon: AlertCircle,
          description: 'Analysis pending.',
        };
    }
  };

  const config = getStatusConfig(label);
  const StatusIcon = config.icon;

  const classList: { name: DiagnosticClass; probKey: keyof ClassProbabilities; color: string; bg: string }[] = [
    { name: 'Normal', probKey: 'Normal', color: 'var(--color-status-normal)', bg: 'var(--color-status-normal-bg)' },
    { name: 'Epileptic', probKey: 'Epileptic', color: 'var(--color-status-epileptic)', bg: 'var(--color-status-epileptic-bg)' },
    { name: "Alzheimer's", probKey: 'Alzheimers', color: 'var(--color-status-alzheimers)', bg: 'var(--color-status-alzheimers-bg)' },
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
      <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] font-mono-clinical">
          Deep Learning Classification Output
        </span>
        <span className="text-[11px] font-mono-clinical" style={{ color: 'var(--color-text-muted)' }}>
          Model: NeuroXNet 1D-CNN+Transformer
        </span>
      </div>

      {/* Main Prediction Banner */}
      <div
        className="p-4 rounded-lg border flex items-start gap-4"
        style={{
          backgroundColor: config.bg,
          borderColor: config.border,
        }}
      >
        <div
          className="p-2.5 rounded-lg shrink-0 mt-0.5"
          style={{
            backgroundColor: config.color,
            color: '#FFFFFF',
          }}
        >
          <StatusIcon className="w-6 h-6 stroke-[2]" />
        </div>

        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold tracking-tight" style={{ color: config.color }}>
              {label}
            </span>
            <div className="text-right">
              <span className="text-2xl font-bold font-mono-clinical" style={{ color: config.color }}>
                {(confidence * 100).toFixed(1)}%
              </span>
              <span className="block text-[10px] font-medium" style={{ color: 'var(--color-text-muted)' }}>
                Confidence Score
              </span>
            </div>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>
            {config.description}
          </p>
        </div>
      </div>

      {/* Multiclass Probability Distribution Bars */}
      <div className="space-y-3 pt-1">
        <span className="text-xs font-semibold block" style={{ color: 'var(--color-text-secondary)' }}>
          Full Class Probability Distribution:
        </span>

        <div className="space-y-2.5 font-mono-clinical text-xs">
          {classList.map((item) => {
            const prob = probabilities[item.probKey] || 0;
            const percentStr = (prob * 100).toFixed(1);
            const isWinner = item.name === label;

            return (
              <div key={item.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className={`font-medium ${isWinner ? 'font-bold' : ''}`} style={{ color: 'var(--color-text-primary)' }}>
                    {item.name} {isWinner && <span className="text-[10px] text-[var(--color-primary)] font-bold">(Predicted)</span>}
                  </span>
                  <span className="font-bold" style={{ color: item.color }}>
                    {percentStr}%
                  </span>
                </div>

                <div
                  className="w-full h-2.5 rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--color-surface-alt)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${percentStr}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
