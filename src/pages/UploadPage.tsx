import React, { useState } from 'react';
import { runInferencePipeline } from '../services/mockApi';
import { Patient, EegSample } from '../types';
import {
  UploadCloud,
  FileSpreadsheet,
  CheckCircle2,
  Cpu,
  BrainCircuit,
  Play,
  ArrowRight,
  ShieldCheck,
  Activity,
} from 'lucide-react';

interface UploadPageProps {
  onPipelineComplete: (patient: Patient, sample: EegSample) => void;
}

export const UploadPage: React.FC<UploadPageProps> = ({ onPipelineComplete }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStageText, setCurrentStageText] = useState('');
  const [progressPercent, setProgressPercent] = useState(0);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);

  const handleRunPipeline = async (sampleName: string) => {
    setIsProcessing(true);
    setSelectedFileName(sampleName);

    try {
      const result = await runInferencePipeline(
        sampleName,
        2.4, // size MB
        (stage, percent) => {
          setCurrentStageText(stage);
          setProgressPercent(percent);
        }
      );

      setIsProcessing(false);
      onPipelineComplete(result.patient, result.sample);
    } catch (err) {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div
        className="p-5 rounded-xl border space-y-2 text-center"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <span
          className="text-xs font-bold uppercase tracking-wider font-mono-clinical block"
          style={{ color: 'var(--color-primary)' }}
        >
          Live Pipeline Execution Demonstration
        </span>
        <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
          EEG Signal Ingestion & Automated XAI Inference
        </h2>
        <p className="text-xs max-w-xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
          Upload European Data Format (.EDF) or CSV multichannel electroencephalogram files. The pipeline automatically filters artifacts, performs deep learning classification, and builds XAI attribution heatmaps.
        </p>
      </div>

      {/* Main Upload Dropzone or Running Pipeline View */}
      {!isProcessing ? (
        <div
          className="p-8 rounded-xl border-2 border-dashed text-center space-y-6 transition-all"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border-strong)',
          }}
        >
          <div
            className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center border"
            style={{
              backgroundColor: 'var(--color-primary-tint)',
              borderColor: 'var(--color-primary)',
              color: 'var(--color-primary)',
            }}
          >
            <UploadCloud className="w-8 h-8 stroke-[1.8]" />
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-bold" style={{ color: 'var(--color-text-primary)' }}>
              Drag & Drop EDF or CSV File Here
            </h3>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              Supports standard 10-20 system leads (Fp1, Fp2, Cz, O1) up to 256 Hz sampling rate.
            </p>
          </div>

          {/* Quick Demo Button for FYP Defense */}
          <div className="pt-4 border-t max-w-md mx-auto space-y-3" style={{ borderColor: 'var(--color-border)' }}>
            <span className="text-xs font-semibold block text-[var(--color-text-secondary)]">
              Or run instant live defense demo using pre-selected clinical sample:
            </span>

            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <button
                onClick={() => handleRunPipeline("Live Demo Sample (Paroxysmal Spike)")}
                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold text-white shadow-xs transition-colors"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run Pipeline with Epileptic Sample</span>
              </button>

              <button
                onClick={() => handleRunPipeline("Live Demo Sample (Alzheimers Slowing)")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors"
                style={{
                  backgroundColor: 'var(--color-surface-alt)',
                  borderColor: 'var(--color-border-strong)',
                  color: 'var(--color-text-primary)',
                }}
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Run with Alzheimer's Sample</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Active Pipeline Processing Stepper Animation */
        <div
          className="p-8 rounded-xl border space-y-6"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-primary)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <Activity className="w-6 h-6 animate-spin" style={{ color: 'var(--color-primary)' }} />
              <div>
                <h3 className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>
                  Executing Diagnostic Pipeline...
                </h3>
                <span className="text-xs font-mono-clinical" style={{ color: 'var(--color-text-muted)' }}>
                  File: {selectedFileName}
                </span>
              </div>
            </div>

            <span className="text-xl font-bold font-mono-clinical" style={{ color: 'var(--color-primary)' }}>
              {progressPercent}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 rounded-full overflow-hidden bg-[var(--color-surface-alt)]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: 'var(--color-primary)',
              }}
            />
          </div>

          {/* Status Label */}
          <div
            className="p-4 rounded-lg border flex items-center gap-3 font-mono-clinical text-xs"
            style={{
              backgroundColor: 'var(--color-primary-tint)',
              borderColor: 'var(--color-primary)',
              color: 'var(--color-primary)',
            }}
          >
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span className="font-bold">{currentStageText}</span>
          </div>

          {/* Stage Milestones Checklist */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono-clinical pt-2">
            <div className={`p-2.5 rounded-lg border ${progressPercent >= 20 ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-gray-50 text-gray-400'}`}>
              1. Signal Upload
            </div>
            <div className={`p-2.5 rounded-lg border ${progressPercent >= 45 ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-gray-50 text-gray-400'}`}>
              2. Preprocessing
            </div>
            <div className={`p-2.5 rounded-lg border ${progressPercent >= 75 ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-gray-50 text-gray-400'}`}>
              3. CNN Inference
            </div>
            <div className={`p-2.5 rounded-lg border ${progressPercent >= 95 ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-gray-50 text-gray-400'}`}>
              4. XAI Calculation
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
