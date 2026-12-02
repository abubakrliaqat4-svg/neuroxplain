/**
 * @license
 * NeuroXplain Clinical EEG & XAI System - Data Types
 */

export type DiagnosticClass = 'Normal' | 'Epileptic' | "Alzheimer's";

export type XaiMethod = 'SHAP' | 'Grad-CAM' | 'LIME';

export type PipelineStage = 'upload' | 'preprocess' | 'inference' | 'explain' | 'report';

export type ChannelName = 'Fp1' | 'Fp2' | 'Cz' | 'O1';

export interface ClassProbabilities {
  Normal: number;
  Epileptic: number;
  Alzheimers: number;
}

export interface PredictionData {
  label: DiagnosticClass;
  confidence: number; // 0 to 1
  probabilities: ClassProbabilities;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  sex: 'M' | 'F';
  eegSampleId: string;
  recordedAt: string;
  prediction: PredictionData;
  clinicalNotes?: string;
  primaryChannel?: ChannelName;
}

export interface EegTimePoint {
  time: number; // time in seconds (e.g. 0.0 to 5.0)
  Fp1: number;
  Fp2: number;
  Cz: number;
  O1: number;
  xaiShap: number;    // 0 to 1 importance score for SHAP
  xaiGradcam: number; // 0 to 1 importance score for Grad-CAM
  xaiLime: number;    // 0 to 1 importance score for LIME
}

export interface EegSample {
  id: string;
  patientId: string;
  durationSeconds: number;
  samplingRateHz: number;
  channels: ChannelName[];
  dataPoints: EegTimePoint[];
  anomalyRegion?: {
    startSec: number;
    endSec: number;
    description: string;
  };
}

export interface XaiExplanation {
  method: XaiMethod;
  naturalLanguageSummary: string;
  topFeatures: Array<{
    feature: string;
    weight: number;
    timeRange: string;
  }>;
  faithfulnessScore: number; // e.g. 0.92
  computeTimeMs: number;
}

export interface ClinicalReport {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientSex: 'M' | 'F';
  eegSampleId: string;
  generatedAt: string;
  prediction: PredictionData;
  primaryXaiMethod: XaiMethod;
  xaiSummary: string;
  clinicianNotes: string;
  verifiedBy: string;
}

export interface XaiComparisonMetric {
  criterion: string;
  shapRating: 'High' | 'Medium' | 'Low';
  gradcamRating: 'High' | 'Medium' | 'Low';
  limeRating: 'High' | 'Medium' | 'Low';
  shapScore: number;     // 0 to 100 for radar/bar charts
  gradcamScore: number;  // 0 to 100
  limeScore: number;     // 0 to 100
  description: string;
}
