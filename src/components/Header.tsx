import React from 'react';
import { Patient } from '../types';
import { UserCheck, Stethoscope, ChevronDown, Bell } from 'lucide-react';

interface HeaderProps {
  patients: Patient[];
  selectedPatientId: string;
  onSelectPatient: (patientId: string) => void;
  activeTabTitle: string;
}

export const Header: React.FC<HeaderProps> = ({
  patients,
  selectedPatientId,
  onSelectPatient,
  activeTabTitle,
}) => {
  const currentPatient = patients.find((p) => p.id === selectedPatientId) || patients[0];

  const getStatusBadgeStyle = (label?: string) => {
    switch (label) {
      case 'Normal':
        return { bg: 'var(--color-status-normal-bg)', color: 'var(--color-status-normal)' };
      case 'Epileptic':
        return { bg: 'var(--color-status-epileptic-bg)', color: 'var(--color-status-epileptic)' };
      case "Alzheimer's":
        return { bg: 'var(--color-status-alzheimers-bg)', color: 'var(--color-status-alzheimers)' };
      default:
        return { bg: 'var(--color-surface-alt)', color: 'var(--color-text-muted)' };
    }
  };

  const badgeStyle = getStatusBadgeStyle(currentPatient?.prediction.label);

  return (
    <header
      className="h-16 border-b flex items-center justify-between px-6 z-10 shrink-0"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Title & Context */}
      <div className="flex items-center gap-4">
        <h1
          className="text-lg font-bold tracking-tight"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {activeTabTitle}
        </h1>

        <div className="h-4 w-px bg-[var(--color-border)]" />

        {/* Quick Patient Switcher */}
        {currentPatient && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
              Active Context:
            </span>
            <div className="relative inline-block">
              <select
                value={selectedPatientId}
                onChange={(e) => onSelectPatient(e.target.value)}
                className="appearance-none text-xs font-semibold pl-2.5 pr-7 py-1 rounded-md border cursor-pointer focus:outline-hidden"
                style={{
                  backgroundColor: 'var(--color-surface-alt)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-primary)',
                }}
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.id} ({p.name} — {p.prediction.label})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-2 pointer-events-none text-[var(--color-text-muted)]" />
            </div>

            {/* Quick Status Badge */}
            <span
              className="text-[11px] font-semibold px-2 py-0.5 rounded-full font-mono-clinical"
              style={{
                backgroundColor: badgeStyle.bg,
                color: badgeStyle.color,
              }}
            >
              {currentPatient.prediction.label} ({(currentPatient.prediction.confidence * 100).toFixed(1)}%)
            </span>
          </div>
        )}
      </div>

      {/* Right User & System Info */}
      <div className="flex items-center gap-4 text-xs">
        {/* System Status Pill */}
        <div
          className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono-clinical"
          style={{
            backgroundColor: 'var(--color-surface-alt)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-secondary)',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-teal-600" />
          <span>GPU Node 01: 34ms</span>
        </div>

        <button
          className="p-2 rounded-lg border hover:bg-[var(--color-surface-alt)] transition-colors relative"
          style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-500" />
        </button>

        <div className="h-4 w-px bg-[var(--color-border)]" />

        {/* Clinician Profile */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs"
            style={{
              backgroundColor: 'var(--color-secondary-tint)',
              borderColor: 'var(--color-border-strong)',
              color: 'var(--color-secondary)',
            }}
          >
            <Stethoscope className="w-4 h-4" />
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="font-semibold text-xs leading-none" style={{ color: 'var(--color-text-primary)' }}>
              Dr. S. Raza, MD
            </span>
            <span className="text-[10px] mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
              UCP Neurology Lab
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
