import React, { useState } from 'react';
import { Settings, Cpu, BrainCircuit, Sliders, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [modelVersion, setModelVersion] = useState('NeuroXNet v2.4-B3 (1D-CNN + Transformer)');
  const [defaultXai, setDefaultXai] = useState('SHAP');
  const [samplingRate, setSamplingRate] = useState('256');
  const [bandpassFilter, setBandpassFilter] = useState('0.5 - 40 Hz');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div
        className="p-5 rounded-xl border space-y-1"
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
          System Configuration
        </span>
        <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
          Clinical Pipeline & XAI Model Settings
        </h2>
        <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
          Configure deep learning classifier weights, default explanation algorithms, and signal filtering parameters.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="p-6 rounded-xl border space-y-6"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {/* Model Selection */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] font-mono-clinical block">
            Deep Learning Model Architecture
          </label>
          <select
            value={modelVersion}
            onChange={(e) => setModelVersion(e.target.value)}
            className="w-full p-2.5 rounded-lg border text-xs font-mono-clinical focus:outline-hidden"
            style={{
              backgroundColor: 'var(--color-surface-alt)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-primary)',
            }}
          >
            <option value="NeuroXNet v2.4-B3 (1D-CNN + Transformer)">
              NeuroXNet v2.4-B3 (1D-CNN + Transformer) — Active FYP Model
            </option>
            <option value="NeuroXNet v2.1-ResNet1D (ResNet18 1D)">
              NeuroXNet v2.1-ResNet1D (1D ResNet Baseline)
            </option>
            <option value="NeuroXNet Ensemble (CNN + LSTM + Transformer)">
              NeuroXNet Ensemble (CNN + LSTM + Transformer)
            </option>
          </select>
        </div>

        {/* Default XAI Method */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] font-mono-clinical block">
            Default XAI Explanation Algorithm
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['SHAP', 'Grad-CAM', 'LIME'].map((method) => (
              <button
                type="button"
                key={method}
                onClick={() => setDefaultXai(method)}
                className={`p-3 rounded-lg border text-xs font-mono-clinical font-semibold transition-all ${
                  defaultXai === method ? 'ring-2 shadow-2xs' : 'hover:border-[var(--color-border-strong)]'
                }`}
                style={{
                  backgroundColor: defaultXai === method ? 'var(--color-primary-tint)' : 'var(--color-surface-alt)',
                  borderColor: defaultXai === method ? 'var(--color-primary)' : 'var(--color-border)',
                  color: defaultXai === method ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                }}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        {/* Signal Preprocessing Configuration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold block" style={{ color: 'var(--color-text-primary)' }}>
              Signal Sampling Frequency
            </label>
            <select
              value={samplingRate}
              onChange={(e) => setSamplingRate(e.target.value)}
              className="w-full p-2.5 rounded-lg border text-xs font-mono-clinical focus:outline-hidden"
              style={{
                backgroundColor: 'var(--color-surface-alt)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-primary)',
              }}
            >
              <option value="256">256 Hz (Standard Clinical Resolution)</option>
              <option value="512">512 Hz (High Frequency Oscillation Research)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold block" style={{ color: 'var(--color-text-primary)' }}>
              Bandpass Filter Frequency Window
            </label>
            <select
              value={bandpassFilter}
              onChange={(e) => setBandpassFilter(e.target.value)}
              className="w-full p-2.5 rounded-lg border text-xs font-mono-clinical focus:outline-hidden"
              style={{
                backgroundColor: 'var(--color-surface-alt)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-primary)',
              }}
            >
              <option value="0.5 - 40 Hz">0.5 – 40 Hz (Standard Clinical Bandpass)</option>
              <option value="1.0 - 30 Hz">1.0 – 30 Hz (Alpha/Beta Focus Band)</option>
              <option value="0.1 - 70 Hz">0.1 – 70 Hz (Wide Spectrum Research)</option>
            </select>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          {isSaved ? (
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1 font-mono-clinical">
              <CheckCircle2 className="w-4 h-4" />
              Settings updated successfully!
            </span>
          ) : (
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              Settings persist across active clinical sessions.
            </span>
          )}

          <button
            type="submit"
            className="px-5 py-2 rounded-lg text-xs font-semibold text-white shadow-xs transition-colors"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
};
