import React, { useState, useEffect } from 'react';
import { ClinicalReport } from '../types';
import { getReports } from '../services/mockApi';
import { ReportModal } from '../components/ReportModal';
import { FileText, Eye, Printer, ShieldCheck, Plus, Calendar } from 'lucide-react';

interface ReportsPageProps {
  onSelectPatient: (patientId: string) => void;
  onNavigateTab: (tab: 'dashboard' | 'patients' | 'upload' | 'comparison' | 'reports' | 'settings') => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({
  onSelectPatient,
  onNavigateTab,
}) => {
  const [reports, setReports] = useState<ClinicalReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<ClinicalReport | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getReports();
      setReports(data);
      setIsLoading(false);
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div
        className="p-5 rounded-xl border flex flex-wrap items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="space-y-1">
          <span
            className="text-xs font-bold uppercase tracking-wider font-mono-clinical block"
            style={{ color: 'var(--color-primary)' }}
          >
            Clinical Archive
          </span>
          <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
            Generated Diagnostic Reports
          </h2>
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            Official verified clinical report artifacts with attached XAI decision rationales and attending neurologist sign-offs.
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('patients')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white shadow-xs transition-colors"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          <Plus className="w-4 h-4" />
          <span>New Analysis Report</span>
        </button>
      </div>

      {/* Reports Directory List */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="p-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
          <h3 className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>
            Verified Report Artifacts ({reports.length})
          </h3>
        </div>

        <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
          {reports.length === 0 ? (
            <div className="p-12 text-center space-y-3" style={{ color: 'var(--color-text-muted)' }}>
              <FileText className="w-8 h-8 mx-auto" />
              <p className="text-xs">No clinical reports generated yet.</p>
              <button
                onClick={() => onNavigateTab('patients')}
                className="px-3 py-1.5 rounded-md text-xs font-semibold border"
                style={{
                  backgroundColor: 'var(--color-primary-tint)',
                  borderColor: 'var(--color-primary)',
                  color: 'var(--color-primary)',
                }}
              >
                Select Patient to Generate Report
              </button>
            </div>
          ) : (
            reports.map((rep) => (
              <div
                key={rep.id}
                className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-[var(--color-surface-alt)] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 font-bold"
                    style={{
                      backgroundColor: 'var(--color-primary-tint)',
                      borderColor: 'var(--color-primary)',
                      color: 'var(--color-primary)',
                    }}
                  >
                    <FileText className="w-5 h-5" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm font-mono-clinical" style={{ color: 'var(--color-text-primary)' }}>
                        {rep.id}
                      </span>
                      <span className="text-xs font-semibold font-mono-clinical px-2 py-0.5 rounded-md border" style={{ backgroundColor: 'var(--color-surface-alt)', borderColor: 'var(--color-border)' }}>
                        {rep.patientName} ({rep.patientId})
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-mono-clinical" style={{ color: 'var(--color-text-muted)' }}>
                      <span>Diagnostic: {rep.prediction.label} ({(rep.prediction.confidence * 100).toFixed(1)}%)</span>
                      <span>Method: {rep.primaryXaiMethod}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(rep.generatedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedReport(rep)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors"
                    style={{
                      backgroundColor: 'var(--color-primary-tint)',
                      borderColor: 'var(--color-primary)',
                      color: 'var(--color-primary)',
                    }}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Report</span>
                  </button>

                  <button
                    onClick={() => setSelectedReport(rep)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors"
                    style={{
                      backgroundColor: 'var(--color-surface-alt)',
                      borderColor: 'var(--color-border-strong)',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print PDF</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Printable Report Modal */}
      {selectedReport && (
        <ReportModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
        />
      )}
    </div>
  );
};
