import React from 'react';
import { PipelineStage } from '../types';
import {
  FileSpreadsheet,
  Filter,
  Cpu,
  BrainCircuit,
  FileCheck2,
  CheckCircle2,
} from 'lucide-react';

interface PipelineStepperProps {
  currentStage: PipelineStage;
  onStageSelect?: (stage: PipelineStage) => void;
}

export const PipelineStepper: React.FC<PipelineStepperProps> = ({
  currentStage,
  onStageSelect,
}) => {
  const stages: {
    id: PipelineStage;
    label: string;
    subtext: string;
    icon: React.ElementType;
  }[] = [
    {
      id: 'upload',
      label: 'EEG Signal Input',
      subtext: 'EDF/CSV 4-Ch Recording',
      icon: FileSpreadsheet,
    },
    {
      id: 'preprocess',
      label: 'Preprocessing',
      subtext: '0.5-40Hz Bandpass + Norm',
      icon: Filter,
    },
    {
      id: 'inference',
      label: 'Model Inference',
      subtext: 'CNN + Transformer Classifier',
      icon: Cpu,
    },
    {
      id: 'explain',
      label: 'XAI Explanation',
      subtext: 'SHAP / Grad-CAM / LIME',
      icon: BrainCircuit,
    },
    {
      id: 'report',
      label: 'Clinician Report',
      subtext: 'Verified Diagnostic Artifact',
      icon: FileCheck2,
    },
  ];

  const getStageIndex = (stage: PipelineStage): number => {
    return stages.findIndex((s) => s.id === stage);
  };

  const currentIndex = getStageIndex(currentStage);

  return (
    <div
      className="w-full p-4 rounded-xl border mb-6"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-semibold uppercase tracking-wider font-mono-clinical"
            style={{ color: 'var(--color-primary)' }}
          >
            End-to-End Clinical Diagnostic Pipeline
          </span>
        </div>
        <span
          className="text-xs font-mono-clinical"
          style={{ color: 'var(--color-text-muted)' }}
        >
          Stage {currentIndex + 1} of 5
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 relative">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          const isCompleted = idx < currentIndex;
          const isCurrent = idx === currentIndex;

          return (
            <div
              key={stage.id}
              onClick={() => onStageSelect && onStageSelect(stage.id)}
              className={`flex items-start gap-3 p-2.5 rounded-lg border transition-all cursor-pointer ${
                isCurrent
                  ? 'ring-2 ring-[var(--color-primary)] shadow-xs'
                  : 'hover:border-[var(--color-border-strong)]'
              }`}
              style={{
                backgroundColor: isCurrent
                  ? 'var(--color-primary-tint)'
                  : isCompleted
                  ? 'var(--color-surface-alt)'
                  : 'var(--color-surface)',
                borderColor: isCurrent
                  ? 'var(--color-primary)'
                  : isCompleted
                  ? 'var(--color-border)'
                  : 'var(--color-border)',
              }}
            >
              <div
                className="w-8 h-8 rounded-md flex items-center justify-center shrink-0 text-xs font-bold"
                style={{
                  backgroundColor: isCurrent
                    ? 'var(--color-primary)'
                    : isCompleted
                    ? 'var(--color-status-normal)'
                    : 'var(--color-border)',
                  color: '#FFFFFF',
                }}
              >
                {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </div>

              <div className="flex flex-col min-w-0">
                <span
                  className="text-xs font-semibold truncate leading-tight"
                  style={{
                    color: isCurrent
                      ? 'var(--color-primary)'
                      : isCompleted
                      ? 'var(--color-text-primary)'
                      : 'var(--color-text-secondary)',
                  }}
                >
                  {stage.label}
                </span>
                <span
                  className="text-[10px] truncate mt-0.5"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {stage.subtext}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
