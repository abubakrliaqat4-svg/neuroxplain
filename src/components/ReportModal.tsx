import React, { useState } from 'react';
import { ClinicalReport } from '../types';
import { Printer, X, ShieldCheck, CheckCircle, FileText, Download } from 'lucide-react';

interface ReportModalProps {
  report: ClinicalReport;
  onClose: () => void;
  onSaveNotes?: (notes: string) => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  report,
  onClose,
  onSaveNotes,
}) => {
  const [notes, setNotes] = useState(report.clinicianNotes || '');
  const [isSaved, setIsSaved] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleSave = () => {
    if (onSaveNotes) {
      onSaveNotes(notes);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs no-print">
      <div
        className="w-full max-w-3xl max-h-[90vh] rounded-xl border flex flex-col shadow-2xl overflow-hidden"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border-strong)',
        }}
      >
        {/* Modal Action Header */}
        <div
          className="flex items-center justify-between px-6 py-3 border-b no-print"
          style={{
            backgroundColor: 'var(--color-surface-alt)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
            <span className="font-bold text-sm" style={{ color: 'var(--color-text-primary)' }}>
              Clinical Diagnostic Report View
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow-2xs transition-colors"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Export PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border hover:bg-[var(--color-surface-alt)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <X className="w-4 h-4" style={{ color: 'var(--color-text-secondary)' }} />
            </button>
          </div>
        </div>

        {/* Printable Letterhead Document Body */}
        <div className="flex-1 p-8 overflow-y-auto space-y-6 text-sm font-sans" id="printable-report">
          {/* Hospital Header */}
          <div className="border-b-2 pb-4 flex justify-between items-start" style={{ borderColor: 'var(--color-primary)' }}>
            <div className="space-y-1">
              <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
                UNIVERSITY OF CENTRAL PUNJAB
              </h2>
              <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-primary)' }}>
                NeuroXplain Clinical EEG & Decision Support System
              </h3>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                Department of Computer Science — Final Year Project Defense Artifact
              </p>
            </div>

            <div className="text-right font-mono-clinical text-xs space-y-0.5" style={{ color: 'var(--color-text-secondary)' }}>
              <div className="font-bold text-sm" style={{ color: 'var(--color-text-primary)' }}>
                Report ID: {report.id}
              </div>
              <div>Date: {new Date(report.generatedAt).toLocaleDateString()}</div>
              <div>Status: Verified Diagnostic</div>
            </div>
          </div>

          {/* Patient Profile Section */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-lg border font-mono-clinical text-xs" style={{ backgroundColor: 'var(--color-surface-alt)', borderColor: 'var(--color-border)' }}>
            <div>
              <span className="block text-[10px] text-[var(--color-text-muted)] font-semibold">PATIENT ID</span>
              <span className="font-bold text-sm">{report.patientId}</span>
            </div>
            <div>
              <span className="block text-[10px] text-[var(--color-text-muted)] font-semibold">PATIENT NAME</span>
              <span className="font-bold text-sm">{report.patientName}</span>
            </div>
            <div>
              <span className="block text-[10px] text-[var(--color-text-muted)] font-semibold">AGE / SEX</span>
              <span className="font-bold text-sm">{report.patientAge} Yrs / {report.patientSex}</span>
            </div>
            <div>
              <span className="block text-[10px] text-[var(--color-text-muted)] font-semibold">EEG SAMPLE ID</span>
              <span className="font-bold text-sm">{report.eegSampleId}</span>
            </div>
          </div>

          {/* Model Diagnostic Result */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] border-b pb-1">
              1. Deep Learning Classification Summary
            </h4>

            <div className="p-4 rounded-lg border flex items-center justify-between" style={{ backgroundColor: 'var(--color-surface-alt)', borderColor: 'var(--color-border)' }}>
              <div>
                <span className="text-xs font-medium block" style={{ color: 'var(--color-text-muted)' }}>
                  Primary Diagnostic Classification:
                </span>
                <span className="text-lg font-bold" style={{ color: 'var(--color-primary)' }}>
                  {report.prediction.label}
                </span>
              </div>

              <div className="text-right font-mono-clinical">
                <span className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
                  {(report.prediction.confidence * 100).toFixed(1)}%
                </span>
                <span className="block text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                  Model Confidence
                </span>
              </div>
            </div>

            {/* Probability Breakdown Table */}
            <div className="border rounded-lg overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead style={{ backgroundColor: 'var(--color-surface-alt)' }}>
                  <tr className="border-b font-mono-clinical" style={{ borderColor: 'var(--color-border)' }}>
                    <th className="p-2.5 font-bold">Diagnostic Class</th>
                    <th className="p-2.5 font-bold">Model Probability</th>
                    <th className="p-2.5 font-bold">Risk Assessment</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                  <tr>
                    <td className="p-2.5 font-semibold">Normal Baseline</td>
                    <td className="p-2.5 font-mono-clinical">{(report.prediction.probabilities.Normal * 100).toFixed(1)}%</td>
                    <td className="p-2.5">Physiological baseline rhythm</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">Epileptic Activity</td>
                    <td className="p-2.5 font-mono-clinical">{(report.prediction.probabilities.Epileptic * 100).toFixed(1)}%</td>
                    <td className="p-2.5">Paroxysmal spike-and-slow-wave discharge risk</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">Alzheimer's Disease</td>
                    <td className="p-2.5 font-mono-clinical">{(report.prediction.probabilities.Alzheimers * 100).toFixed(1)}%</td>
                    <td className="p-2.5">Pathological power spectral slowing risk</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Explainable AI Rationale */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] border-b pb-1">
              2. Explainable AI (XAI) Attribution ({report.primaryXaiMethod})
            </h4>

            <div className="p-3.5 rounded-lg border text-xs leading-relaxed space-y-1" style={{ backgroundColor: 'var(--color-primary-tint)', borderColor: 'var(--color-primary)' }}>
              <span className="font-bold block" style={{ color: 'var(--color-primary)' }}>
                {report.primaryXaiMethod} Method Rationale:
              </span>
              <p>{report.xaiSummary}</p>
            </div>
          </div>

          {/* Clinician Notes Form */}
          <div className="space-y-2 no-print">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] block">
              3. Attending Clinician Notes & Verification
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Enter neurologist clinical observations and diagnostic sign-off..."
              className="w-full p-3 rounded-lg border text-xs focus:outline-hidden font-sans"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-primary)',
              }}
            />
            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors"
                style={{
                  backgroundColor: 'var(--color-surface-alt)',
                  borderColor: 'var(--color-border-strong)',
                  color: 'var(--color-text-primary)',
                }}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isSaved ? 'Notes Saved!' : 'Save Clinician Sign-off'}</span>
              </button>
            </div>
          </div>

          {/* Signature Block */}
          <div className="pt-6 border-t flex justify-between items-end text-xs" style={{ borderColor: 'var(--color-border)' }}>
            <div className="space-y-1">
              <span className="block font-bold text-[var(--color-text-primary)]">Verified By:</span>
              <span className="block font-medium">{report.verifiedBy}</span>
              <span className="block text-[10px] text-[var(--color-text-muted)]">Attending Neurologist, UCP Health Systems</span>
            </div>

            <div className="text-right space-y-1 font-mono-clinical text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              <div className="border-b w-48 ml-auto pb-1 mb-1 font-semibold text-center text-black">
                Dr. S. Raza, MD
              </div>
              <div>Digital Signature Token: 0x9F4B...2026</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
