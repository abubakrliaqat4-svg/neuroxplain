import React from 'react';
import { Patient, DiagnosticClass } from '../types';
import {
  Users,
  Activity,
  Award,
  UploadCloud,
  ChevronRight,
  ShieldAlert,
  CheckCircle,
  Brain,
  FileText,
} from 'lucide-react';

interface DashboardPageProps {
  patients: Patient[];
  onSelectPatient: (patientId: string) => void;
  onNavigateTab: (tab: 'dashboard' | 'patients' | 'upload' | 'comparison' | 'reports' | 'settings') => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  patients,
  onSelectPatient,
  onNavigateTab,
}) => {
  // Compute Stats
  const totalCount = patients.length;
  const normalCount = patients.filter((p) => p.prediction.label === 'Normal').length;
  const epilepticCount = patients.filter((p) => p.prediction.label === 'Epileptic').length;
  const alzheimersCount = patients.filter((p) => p.prediction.label === "Alzheimer's").length;

  const avgConfidence = totalCount
    ? (
        patients.reduce((acc, p) => acc + p.prediction.confidence, 0) / totalCount
      ) * 100
    : 0;

  const getStatusBadge = (cls: DiagnosticClass) => {
    switch (cls) {
      case 'Normal':
        return {
          bg: 'var(--color-status-normal-bg)',
          color: 'var(--color-status-normal)',
          label: 'Normal',
        };
      case 'Epileptic':
        return {
          bg: 'var(--color-status-epileptic-bg)',
          color: 'var(--color-status-epileptic)',
          label: 'Epileptic',
        };
      case "Alzheimer's":
        return {
          bg: 'var(--color-status-alzheimers-bg)',
          color: 'var(--color-status-alzheimers)',
          label: "Alzheimer's",
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Welcome & Quick Upload Banner */}
      <div
        className="p-5 rounded-xl border flex flex-wrap items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span
              className="text-xs font-bold uppercase tracking-wider font-mono-clinical"
              style={{ color: 'var(--color-primary)' }}
            >
              NeuroXplain Overview
            </span>
          </div>
          <h2 className="text-lg font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
            Clinical EEG Diagnostic & XAI Decision Support System
          </h2>
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            Automated deep learning classification (1D-CNN + Transformer) with SHAP, Grad-CAM, and LIME interpretability.
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('upload')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white shadow-xs transition-colors shrink-0"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload New EEG Recording</span>
        </button>
      </div>

      {/* Top 3 Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Stat 1: Total Analyzed */}
        <div
          className="p-4 rounded-xl border flex items-center justify-between"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="space-y-1">
            <span className="text-xs font-medium block" style={{ color: 'var(--color-text-muted)' }}>
              Total Patients Analyzed
            </span>
            <span className="text-2xl font-bold font-mono-clinical" style={{ color: 'var(--color-text-primary)' }}>
              {totalCount}
            </span>
            <span className="text-[10px] block" style={{ color: 'var(--color-text-muted)' }}>
              100% pipeline processed
            </span>
          </div>
          <div
            className="p-3 rounded-lg shrink-0"
            style={{ backgroundColor: 'var(--color-primary-tint)', color: 'var(--color-primary)' }}
          >
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 2: Class Distribution */}
        <div
          className="p-4 rounded-xl border flex items-center justify-between"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="space-y-1.5 flex-1 pr-2">
            <span className="text-xs font-medium block" style={{ color: 'var(--color-text-muted)' }}>
              Diagnostic Distribution
            </span>
            <div className="flex items-center gap-2 text-xs font-mono-clinical">
              <span style={{ color: 'var(--color-status-normal)' }}>{normalCount} N</span>
              <span>/</span>
              <span style={{ color: 'var(--color-status-epileptic)' }}>{epilepticCount} E</span>
              <span>/</span>
              <span style={{ color: 'var(--color-status-alzheimers)' }}>{alzheimersCount} A</span>
            </div>

            {/* Distribution Bar */}
            <div className="w-full h-2 rounded-full overflow-hidden flex bg-[var(--color-surface-alt)]">
              <div
                style={{
                  width: `${(normalCount / totalCount) * 100}%`,
                  backgroundColor: 'var(--color-status-normal)',
                }}
              />
              <div
                style={{
                  width: `${(epilepticCount / totalCount) * 100}%`,
                  backgroundColor: 'var(--color-status-epileptic)',
                }}
              />
              <div
                style={{
                  width: `${(alzheimersCount / totalCount) * 100}%`,
                  backgroundColor: 'var(--color-status-alzheimers)',
                }}
              />
            </div>
          </div>
          <div
            className="p-3 rounded-lg shrink-0"
            style={{ backgroundColor: 'var(--color-secondary-tint)', color: 'var(--color-secondary)' }}
          >
            <Activity className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 3: Avg Confidence */}
        <div
          className="p-4 rounded-xl border flex items-center justify-between"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="space-y-1">
            <span className="text-xs font-medium block" style={{ color: 'var(--color-text-muted)' }}>
              Mean Classifier Confidence
            </span>
            <span className="text-2xl font-bold font-mono-clinical" style={{ color: 'var(--color-primary)' }}>
              {avgConfidence.toFixed(1)}%
            </span>
            <span className="text-[10px] block" style={{ color: 'var(--color-text-muted)' }}>
              High reliability threshold (&gt;85%)
            </span>
          </div>
          <div
            className="p-3 rounded-lg shrink-0"
            style={{ backgroundColor: 'var(--color-primary-tint)', color: 'var(--color-primary)' }}
          >
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Recent Analyses Table */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          className="p-4 border-b flex items-center justify-between"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div>
            <h3 className="text-sm font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
              Recent Clinical EEG Analyses
            </h3>
            <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              Select a patient record to inspect the complete signal waveform and XAI attribution map.
            </span>
          </div>

          <button
            onClick={() => onNavigateTab('patients')}
            className="text-xs font-semibold flex items-center gap-1 hover:underline"
            style={{ color: 'var(--color-primary)' }}
          >
            <span>View All Patients</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead style={{ backgroundColor: 'var(--color-surface-alt)' }}>
              <tr className="border-b font-mono-clinical" style={{ borderColor: 'var(--color-border)' }}>
                <th className="p-3.5 font-bold">Patient ID</th>
                <th className="p-3.5 font-bold">Name & Age</th>
                <th className="p-3.5 font-bold">Recording Date</th>
                <th className="p-3.5 font-bold">Predicted Class</th>
                <th className="p-3.5 font-bold">Confidence</th>
                <th className="p-3.5 font-bold">Lead</th>
                <th className="p-3.5 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {patients.map((patient) => {
                const badge = getStatusBadge(patient.prediction.label);

                return (
                  <tr
                    key={patient.id}
                    className="hover:bg-[var(--color-surface-alt)] transition-colors cursor-pointer"
                    onClick={() => {
                      onSelectPatient(patient.id);
                      onNavigateTab('patients');
                    }}
                  >
                    <td className="p-3.5 font-mono-clinical font-bold" style={{ color: 'var(--color-text-primary)' }}>
                      {patient.id}
                    </td>
                    <td className="p-3.5 font-semibold">
                      {patient.name}{' '}
                      <span className="text-[11px] font-normal" style={{ color: 'var(--color-text-muted)' }}>
                        ({patient.age}y, {patient.sex})
                      </span>
                    </td>
                    <td className="p-3.5 font-mono-clinical" style={{ color: 'var(--color-text-secondary)' }}>
                      {new Date(patient.recordedAt).toLocaleDateString()}
                    </td>
                    <td className="p-3.5">
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-bold font-mono-clinical inline-block"
                        style={{
                          backgroundColor: badge.bg,
                          color: badge.color,
                        }}
                      >
                        {badge.label}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono-clinical font-bold" style={{ color: 'var(--color-primary)' }}>
                      {(patient.prediction.confidence * 100).toFixed(1)}%
                    </td>
                    <td className="p-3.5 font-mono-clinical text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                      {patient.primaryChannel || 'Fp1'}
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectPatient(patient.id);
                          onNavigateTab('patients');
                        }}
                        className="px-3 py-1 rounded-md text-[11px] font-semibold border transition-colors"
                        style={{
                          backgroundColor: 'var(--color-primary-tint)',
                          borderColor: 'var(--color-primary)',
                          color: 'var(--color-primary)',
                        }}
                      >
                        Inspect XAI
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
