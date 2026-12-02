import React, { useState, useEffect } from 'react';
import {
  Patient,
  EegSample,
  XaiExplanation,
  XaiMethod,
  ClinicalReport,
} from '../types';
import {
  getEegSample,
  getExplanation,
  saveReport,
} from '../services/mockApi';
import { PipelineStepper } from '../components/PipelineStepper';
import { EegSignalViewer } from '../components/EegSignalViewer';
import { PredictionCard } from '../components/PredictionCard';
import { XaiPanel } from '../components/XaiPanel';
import { ReportModal } from '../components/ReportModal';
import {
  User,
  Calendar,
  Activity,
  FileCheck2,
  FileText,
  AlertCircle,
  Save,
  CheckCircle2,
} from 'lucide-react';

interface PatientDetailPageProps {
  patient: Patient;
  onSelectReport?: (report: ClinicalReport) => void;
}

export const PatientDetailPage: React.FC<PatientDetailPageProps> = ({
  patient,
  onSelectReport,
}) => {
  const [eegSample, setEegSample] = useState<EegSample | null>(null);
  const [explanations, setExplanations] = useState<Record<XaiMethod, XaiExplanation> | null>(null);
  const [activeXaiMethod, setActiveXaiMethod] = useState<XaiMethod>('SHAP');
  const [isCompareMode, setIsCompareMode] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [clinicalNotes, setClinicalNotes] = useState<string>(patient.clinicalNotes || '');
  const [showReportModal, setShowReportModal] = useState<boolean>(false);
  const [generatedReport, setGeneratedReport] = useState<ClinicalReport | null>(null);
  const [notesSavedAlert, setNotesSavedAlert] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    async function loadData() {
      try {
        const sample = await getEegSample(patient.eegSampleId);
        const shapExp = await getExplanation(patient.eegSampleId, 'SHAP');
        const gradcamExp = await getExplanation(patient.eegSampleId, 'Grad-CAM');
        const limeExp = await getExplanation(patient.eegSampleId, 'LIME');

        if (isMounted) {
          setEegSample(sample);
          setExplanations({
            SHAP: shapExp,
            'Grad-CAM': gradcamExp,
            LIME: limeExp,
          });
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) setIsLoading(false);
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, [patient.id, patient.eegSampleId]);

  const handleGenerateReport = async () => {
    const report: ClinicalReport = {
      id: `REP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      patientId: patient.id,
      patientName: patient.name,
      patientAge: patient.age,
      patientSex: patient.sex,
      eegSampleId: patient.eegSampleId,
      generatedAt: new Date().toISOString(),
      prediction: patient.prediction,
      primaryXaiMethod: activeXaiMethod,
      xaiSummary:
        explanations?.[activeXaiMethod]?.naturalLanguageSummary ||
        'Model classification supported by XAI feature attribution.',
      clinicianNotes: clinicalNotes || patient.clinicalNotes || 'Diagnostic verification completed.',
      verifiedBy: 'Dr. S. Raza, MD (Attending Neurologist)',
    };

    await saveReport(report);
    setGeneratedReport(report);
    setShowReportModal(true);
    if (onSelectReport) onSelectReport(report);
  };

  const handleSaveNotes = () => {
    patient.clinicalNotes = clinicalNotes;
    setNotesSavedAlert(true);
    setTimeout(() => setNotesSavedAlert(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Patient Profile Header Card */}
      <div
        className="p-5 rounded-xl border flex flex-wrap items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl border flex items-center justify-center font-bold text-lg"
            style={{
              backgroundColor: 'var(--color-primary-tint)',
              borderColor: 'var(--color-primary)',
              color: 'var(--color-primary)',
            }}
          >
            <User className="w-6 h-6 stroke-[2]" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
                {patient.name} ({patient.id})
              </h2>
              <span className="text-xs font-mono-clinical font-semibold px-2 py-0.5 rounded-md border" style={{ backgroundColor: 'var(--color-surface-alt)', borderColor: 'var(--color-border)' }}>
                {patient.age} Yrs / {patient.sex}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono-clinical" style={{ color: 'var(--color-text-muted)' }}>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Recorded: {new Date(patient.recordedAt).toLocaleString()}
              </span>
              <span>Sample: {patient.eegSampleId}</span>
              <span>Lead: {patient.primaryChannel || 'Fp1'}</span>
            </div>
          </div>
        </div>

        {/* Generate Report Button */}
        <button
          onClick={handleGenerateReport}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white shadow-xs transition-colors"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          <FileCheck2 className="w-4 h-4" />
          <span>Generate Official Report</span>
        </button>
      </div>

      {/* Visual Pipeline Stepper */}
      <PipelineStepper currentStage="explain" />

      {/* Skeleton Loading State */}
      {isLoading ? (
        <div className="p-12 text-center rounded-xl border space-y-3" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <Activity className="w-8 h-8 animate-spin mx-auto" style={{ color: 'var(--color-primary)' }} />
          <p className="text-xs font-mono-clinical font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
            Loading Multichannel Signal Waveforms & Calculating XAI Importance Maps...
          </p>
        </div>
      ) : (
        <>
          {/* EEG Signal Viewer */}
          {eegSample && (
            <EegSignalViewer
              dataPoints={eegSample.dataPoints}
              activeXaiMethod={isCompareMode ? 'ALL' : activeXaiMethod}
              anomalyRegion={eegSample.anomalyRegion}
              primaryChannel={patient.primaryChannel}
            />
          )}

          {/* Two Column Layout: Prediction & XAI Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Left 2 Cols: Model Prediction Card */}
            <div className="lg:col-span-2">
              <PredictionCard
                label={patient.prediction.label}
                confidence={patient.prediction.confidence}
                probabilities={patient.prediction.probabilities}
              />
            </div>

            {/* Right 3 Cols: XAI Multi-Method Explanation Panel */}
            <div className="lg:col-span-3">
              {explanations && (
                <XaiPanel
                  explanations={explanations}
                  activeMethod={activeXaiMethod}
                  onMethodChange={setActiveXaiMethod}
                  isCompareMode={isCompareMode}
                  onToggleCompare={() => setIsCompareMode(!isCompareMode)}
                />
              )}
            </div>
          </div>

          {/* Clinician Notes Section */}
          <div
            className="p-5 rounded-xl border space-y-3"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] font-mono-clinical">
                  Clinician Diagnostic Notes & Observations
                </h3>
              </div>

              {notesSavedAlert && (
                <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1 font-mono-clinical">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Notes Updated!
                </span>
              )}
            </div>

            <textarea
              value={clinicalNotes}
              onChange={(e) => setClinicalNotes(e.target.value)}
              rows={3}
              placeholder="Record clinical impressions, EEG artifact observations, or neurologist comments..."
              className="w-full p-3 rounded-lg border text-xs focus:outline-hidden font-sans"
              style={{
                backgroundColor: 'var(--color-surface-alt)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-primary)',
              }}
            />

            <div className="flex justify-between items-center pt-1">
              <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                Note changes will be attached to any exported clinical report.
              </span>
              <button
                onClick={handleSaveNotes}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors"
                style={{
                  backgroundColor: 'var(--color-surface-alt)',
                  borderColor: 'var(--color-border-strong)',
                  color: 'var(--color-text-primary)',
                }}
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Notes</span>
              </button>
            </div>
          </div>
        </>
      )}

      {/* Printable Report Modal */}
      {showReportModal && generatedReport && (
        <ReportModal
          report={generatedReport}
          onClose={() => setShowReportModal(false)}
          onSaveNotes={(newNotes) => setClinicalNotes(newNotes)}
        />
      )}
    </div>
  );
};
