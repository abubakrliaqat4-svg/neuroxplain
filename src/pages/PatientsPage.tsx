import React, { useState } from 'react';
import { Patient, DiagnosticClass } from '../types';
import { Search, Filter, ChevronRight, Activity, ArrowUpDown } from 'lucide-react';

interface PatientsPageProps {
  patients: Patient[];
  onSelectPatient: (patientId: string) => void;
  onNavigateToDetail: () => void;
}

export const PatientsPage: React.FC<PatientsPageProps> = ({
  patients,
  onSelectPatient,
  onNavigateToDetail,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState<'ALL' | DiagnosticClass>('ALL');

  const filteredPatients = patients.filter((p) => {
    const matchesSearch =
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = classFilter === 'ALL' || p.prediction.label === classFilter;
    return matchesSearch && matchesFilter;
  });

  const getStatusStyle = (cls: DiagnosticClass) => {
    switch (cls) {
      case 'Normal':
        return { bg: 'var(--color-status-normal-bg)', color: 'var(--color-status-normal)' };
      case 'Epileptic':
        return { bg: 'var(--color-status-epileptic-bg)', color: 'var(--color-status-epileptic)' };
      case "Alzheimer's":
        return { bg: 'var(--color-status-alzheimers-bg)', color: 'var(--color-status-alzheimers)' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Header */}
      <div
        className="p-4 rounded-xl border flex flex-wrap items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {/* Search Bar */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[var(--color-text-muted)]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Patient ID or Name (e.g. P-1077 or Patient B)..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border text-xs focus:outline-hidden font-mono-clinical"
            style={{
              backgroundColor: 'var(--color-surface-alt)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-primary)',
            }}
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5" style={{ color: 'var(--color-text-muted)' }} />
          <span className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
            Filter Class:
          </span>
          {(['ALL', 'Normal', 'Epileptic', "Alzheimer's"] as const).map((cls) => {
            const isActive = classFilter === cls;
            return (
              <button
                key={cls}
                onClick={() => setClassFilter(cls)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-all border ${
                  isActive ? 'shadow-2xs' : 'hover:bg-[var(--color-surface-alt)]'
                }`}
                style={{
                  backgroundColor: isActive ? 'var(--color-primary-tint)' : 'transparent',
                  borderColor: isActive ? 'var(--color-primary)' : 'var(--color-border)',
                  color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                }}
              >
                {cls}
              </button>
            );
          })}
        </div>
      </div>

      {/* Directory Table */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="p-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
          <h3 className="text-sm font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
            Patient EEG Directory ({filteredPatients.length} Records)
          </h3>
          <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
            Click any row to open full waveform, model classification, and SHAP/Grad-CAM/LIME analysis.
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead style={{ backgroundColor: 'var(--color-surface-alt)' }}>
              <tr className="border-b font-mono-clinical" style={{ borderColor: 'var(--color-border)' }}>
                <th className="p-3.5 font-bold">Patient ID</th>
                <th className="p-3.5 font-bold">Name</th>
                <th className="p-3.5 font-bold">Demographics</th>
                <th className="p-3.5 font-bold">Recording Timestamp</th>
                <th className="p-3.5 font-bold">Predicted Class</th>
                <th className="p-3.5 font-bold">Confidence</th>
                <th className="p-3.5 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    No patient records match the search criteria.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((patient) => {
                  const style = getStatusStyle(patient.prediction.label);

                  return (
                    <tr
                      key={patient.id}
                      onClick={() => {
                        onSelectPatient(patient.id);
                        onNavigateToDetail();
                      }}
                      className="hover:bg-[var(--color-surface-alt)] transition-colors cursor-pointer"
                    >
                      <td className="p-3.5 font-mono-clinical font-bold" style={{ color: 'var(--color-text-primary)' }}>
                        {patient.id}
                      </td>
                      <td className="p-3.5 font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                        {patient.name}
                      </td>
                      <td className="p-3.5 font-mono-clinical" style={{ color: 'var(--color-text-secondary)' }}>
                        {patient.age} yrs / {patient.sex}
                      </td>
                      <td className="p-3.5 font-mono-clinical" style={{ color: 'var(--color-text-muted)' }}>
                        {new Date(patient.recordedAt).toLocaleString()}
                      </td>
                      <td className="p-3.5">
                        <span
                          className="px-2.5 py-1 rounded-full text-[11px] font-bold font-mono-clinical"
                          style={{
                            backgroundColor: style.bg,
                            color: style.color,
                          }}
                        >
                          {patient.prediction.label}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono-clinical font-bold" style={{ color: 'var(--color-primary)' }}>
                        {(patient.prediction.confidence * 100).toFixed(1)}%
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectPatient(patient.id);
                            onNavigateToDetail();
                          }}
                          className="px-3 py-1.5 rounded-md text-[11px] font-semibold border flex items-center gap-1 ml-auto transition-colors"
                          style={{
                            backgroundColor: 'var(--color-primary-tint)',
                            borderColor: 'var(--color-primary)',
                            color: 'var(--color-primary)',
                          }}
                        >
                          <span>Open Analysis</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
