/**
 * ============================================================================
 * NeuroXplain Clinical Decision Support API - Mock Service Layer
 * ============================================================================
 * SEAM FOR REAL BACKEND INTEGRATION:
 * This module simulates the asynchronous backend pipeline for EEG classification
 * and Explainable AI (XAI) feature attribution.
 * 
 * To connect to a live backend (e.g., FastAPI, Flask, PyTorch / SHAP / Grad-CAM):
 * 1. Replace the mock return values in these functions with fetch() / axios calls
 *    pointing to your API endpoints (e.g. POST /api/v1/predict, GET /api/v1/explain).
 * 2. Maintain the returned JSON shapes defined in `src/types.ts`.
 * ============================================================================
 */

import {
  Patient,
  EegSample,
  EegTimePoint,
  XaiExplanation,
  XaiMethod,
  ClinicalReport,
  XaiComparisonMetric,
} from '../types';

// Mock Patient Directory as specified in PRD Section 5
export const MOCK_PATIENTS: Patient[] = [
  {
    id: "P-1042",
    name: "Patient A",
    age: 34,
    sex: "M",
    eegSampleId: "EEG-1042-A",
    recordedAt: "2026-08-01T09:14:00Z",
    prediction: {
      label: "Normal",
      confidence: 0.962,
      probabilities: { Normal: 0.962, Epileptic: 0.021, Alzheimers: 0.017 },
    },
    primaryChannel: "Fp1",
    clinicalNotes: "Routine baseline screening. Patient reported no prior seizure history or cognitive decline.",
  },
  {
    id: "P-1077",
    name: "Patient B",
    age: 58,
    sex: "F",
    eegSampleId: "EEG-1077-A",
    recordedAt: "2026-08-03T11:02:00Z",
    prediction: {
      label: "Epileptic",
      confidence: 0.941,
      probabilities: { Normal: 0.038, Epileptic: 0.941, Alzheimers: 0.021 },
    },
    primaryChannel: "Fp1",
    clinicalNotes: "Admitted following transient loss of consciousness. EEG exhibits paroxysmal 3Hz spike-wave complexes.",
  },
  {
    id: "P-1103",
    name: "Patient C",
    age: 71,
    sex: "F",
    eegSampleId: "EEG-1103-A",
    recordedAt: "2026-08-05T14:47:00Z",
    prediction: {
      label: "Alzheimer's",
      confidence: 0.887,
      probabilities: { Normal: 0.065, Epileptic: 0.048, Alzheimers: 0.887 },
    },
    primaryChannel: "Cz",
    clinicalNotes: "Evaluated for progressive short-term memory deficits. EEG reveals diffuse theta/delta background slowing.",
  },
];

// Generate synthetic EEG waveform data with specific clinical phenomena
function generateSyntheticWaveform(sampleId: string): EegTimePoint[] {
  const dataPoints: EegTimePoint[] = [];
  const numSteps = 50; // 5.0 seconds at 10 Hz resolution
  const dt = 0.1;

  for (let i = 0; i < numSteps; i++) {
    const t = Number((i * dt).toFixed(1));

    let fp1 = Math.sin(2 * Math.PI * 10 * t) * 12 + Math.cos(2 * Math.PI * 4 * t) * 5;
    let fp2 = Math.sin(2 * Math.PI * 9.8 * t) * 11 + Math.sin(2 * Math.PI * 5 * t) * 4;
    let cz  = Math.cos(2 * Math.PI * 10.2 * t) * 14 + Math.sin(2 * Math.PI * 3 * t) * 3;
    let o1  = Math.sin(2 * Math.PI * 11 * t) * 15 + Math.cos(2 * Math.PI * 6 * t) * 4;

    let shapScore = 0.08;
    let gradcamScore = 0.06;
    let limeScore = 0.07;

    if (sampleId === "EEG-1077-A") {
      // Epileptic sample: High-amplitude paroxysmal spike-wave burst at t = 2.1s to 3.5s
      if (t >= 2.0 && t <= 3.6) {
        const spikeIntensity = Math.sin((t - 2.0) * Math.PI / 1.6);
        fp1 += Math.sin(2 * Math.PI * 3 * t) * 65 * spikeIntensity + (i % 2 === 0 ? 35 : -30);
        fp2 += Math.sin(2 * Math.PI * 3 * t) * 58 * spikeIntensity + (i % 2 === 0 ? 30 : -25);
        cz  += Math.sin(2 * Math.PI * 3 * t) * 30 * spikeIntensity;

        // XAI Importance peaks sharply during anomaly
        shapScore = Math.min(0.98, 0.25 + 0.72 * spikeIntensity);
        gradcamScore = Math.min(0.94, 0.20 + 0.70 * spikeIntensity);
        limeScore = Math.min(0.91, 0.18 + 0.68 * spikeIntensity);
      } else {
        shapScore = 0.10 + Math.random() * 0.05;
        gradcamScore = 0.08 + Math.random() * 0.04;
        limeScore = 0.09 + Math.random() * 0.05;
      }
    } else if (sampleId === "EEG-1103-A") {
      // Alzheimer's sample: Pathological slowing (theta 5Hz dominant) and overall amplitude attenuation
      fp1 = Math.sin(2 * Math.PI * 5 * t) * 8 + Math.cos(2 * Math.PI * 2 * t) * 4;
      fp2 = Math.sin(2 * Math.PI * 4.8 * t) * 7 + Math.cos(2 * Math.PI * 2.2 * t) * 5;
      cz  = Math.sin(2 * Math.PI * 4.5 * t) * 9 + Math.sin(2 * Math.PI * 1.8 * t) * 6;
      o1  = Math.cos(2 * Math.PI * 5.2 * t) * 8 + Math.cos(2 * Math.PI * 2.1 * t) * 5;

      // XAI highlights diffuse power spectral slowing in posterior Cz/O1 channels
      if (t >= 1.2 && t <= 4.2) {
        shapScore = 0.68 + Math.sin(t) * 0.15;
        gradcamScore = 0.62 + Math.cos(t) * 0.12;
        limeScore = 0.60 + Math.sin(t * 1.5) * 0.14;
      }
    } else {
      // Normal sample: Healthy posterior 10Hz alpha rhythm with stable baseline noise
      shapScore = 0.05 + Math.random() * 0.04;
      gradcamScore = 0.04 + Math.random() * 0.03;
      limeScore = 0.05 + Math.random() * 0.04;
    }

    dataPoints.push({
      time: t,
      Fp1: Number(fp1.toFixed(2)),
      Fp2: Number(fp2.toFixed(2)),
      Cz: Number(cz.toFixed(2)),
      O1: Number(o1.toFixed(2)),
      xaiShap: Number(shapScore.toFixed(3)),
      xaiGradcam: Number(gradcamScore.toFixed(3)),
      xaiLime: Number(limeScore.toFixed(3)),
    });
  }

  return dataPoints;
}

// Pre-generated Samples Cache
const MOCK_SAMPLES: Record<string, EegSample> = {
  "EEG-1042-A": {
    id: "EEG-1042-A",
    patientId: "P-1042",
    durationSeconds: 5.0,
    samplingRateHz: 256,
    channels: ["Fp1", "Fp2", "Cz", "O1"],
    dataPoints: generateSyntheticWaveform("EEG-1042-A"),
  },
  "EEG-1077-A": {
    id: "EEG-1077-A",
    patientId: "P-1077",
    durationSeconds: 5.0,
    samplingRateHz: 256,
    channels: ["Fp1", "Fp2", "Cz", "O1"],
    dataPoints: generateSyntheticWaveform("EEG-1077-A"),
    anomalyRegion: {
      startSec: 2.0,
      endSec: 3.6,
      description: "High-amplitude 3Hz paroxysmal spike-and-slow-wave discharge burst on frontal channels Fp1-Fp2.",
    },
  },
  "EEG-1103-A": {
    id: "EEG-1103-A",
    patientId: "P-1103",
    durationSeconds: 5.0,
    samplingRateHz: 256,
    channels: ["Fp1", "Fp2", "Cz", "O1"],
    dataPoints: generateSyntheticWaveform("EEG-1103-A"),
    anomalyRegion: {
      startSec: 1.2,
      endSec: 4.2,
      description: "Persistent theta-frequency slowing (4-6 Hz) and global peak alpha frequency reduction.",
    },
  },
};

// Mock XAI Explanations per sample and method
const MOCK_EXPLANATIONS: Record<string, Record<XaiMethod, XaiExplanation>> = {
  "EEG-1077-A": {
    SHAP: {
      method: "SHAP",
      naturalLanguageSummary:
        "SHAP attributes 68.4% of the Epileptic classification model decision to the 2.0s–3.6s window, coinciding with high-amplitude spike-and-slow-wave discharge on Fp1 and Fp2.",
      topFeatures: [
        { feature: "Fp1 3Hz Spike Amplitude Peak", weight: 0.42, timeRange: "2.1s - 3.4s" },
        { feature: "Fp2 Phase Synchronization", weight: 0.28, timeRange: "2.2s - 3.2s" },
        { feature: "Cz Transients Correlation", weight: 0.16, timeRange: "2.5s - 3.0s" },
      ],
      faithfulnessScore: 0.94,
      computeTimeMs: 412,
    },
    "Grad-CAM": {
      method: "Grad-CAM",
      naturalLanguageSummary:
        "Grad-CAM feature maps highlight intense convolutional attention across layer conv3_2 in the 2.0s–3.5s range, pin-pointing paroxysmal voltage surges in frontal derivation.",
      topFeatures: [
        { feature: "Conv Layer 3 Activation Map", weight: 0.48, timeRange: "2.0s - 3.5s" },
        { feature: "Frontal Spatial Kernel Focus", weight: 0.26, timeRange: "2.1s - 3.2s" },
        { feature: "High-Beta Frequency Receptive Field", weight: 0.14, timeRange: "2.3s - 2.9s" },
      ],
      faithfulnessScore: 0.89,
      computeTimeMs: 185,
    },
    LIME: {
      method: "LIME",
      naturalLanguageSummary:
        "Local linear surrogate model assigns high positive coefficients (+0.74) to peak-to-peak voltage exceedance above 80µV during time step 2.3s–3.1s.",
      topFeatures: [
        { feature: "Fp1 Peak Voltage > 80µV", weight: 0.51, timeRange: "2.2s - 3.1s" },
        { feature: "Low-Frequency Power Surge", weight: 0.22, timeRange: "2.0s - 3.6s" },
        { feature: "Inter-channel Asymmetry Ratio", weight: 0.12, timeRange: "2.4s - 3.0s" },
      ],
      faithfulnessScore: 0.86,
      computeTimeMs: 340,
    },
  },
  "EEG-1103-A": {
    SHAP: {
      method: "SHAP",
      naturalLanguageSummary:
        "SHAP attributes 58.2% of the Alzheimer's prediction to widespread theta band power increase (4-7 Hz) across Cz and O1 leads throughout the 1.2s–4.2s interval.",
      topFeatures: [
        { feature: "Cz Theta Band Slowing (4-7Hz)", weight: 0.38, timeRange: "1.2s - 4.2s" },
        { feature: "O1 Alpha Power Attenuation", weight: 0.29, timeRange: "1.5s - 4.0s" },
        { feature: "Global Spectral Entropy Shift", weight: 0.18, timeRange: "2.0s - 3.8s" },
      ],
      faithfulnessScore: 0.91,
      computeTimeMs: 445,
    },
    "Grad-CAM": {
      method: "Grad-CAM",
      naturalLanguageSummary:
        "Grad-CAM activation highlights temporal persistence of low-frequency oscillations in deeper temporal layers, signaling background slowing characteristic of neurodegeneration.",
      topFeatures: [
        { feature: "Central-Occipital Feature Receptive", weight: 0.41, timeRange: "1.5s - 4.0s" },
        { feature: "Low Frequency Filter Responsiveness", weight: 0.31, timeRange: "1.2s - 3.8s" },
        { feature: "Amplitude Modulated Envelope", weight: 0.15, timeRange: "2.1s - 3.5s" },
      ],
      faithfulnessScore: 0.87,
      computeTimeMs: 192,
    },
    LIME: {
      method: "LIME",
      naturalLanguageSummary:
        "LIME surrogate local model assigns strong weights to reduced alpha/theta ratio and attenuated peak frequency variance across posterior derivation.",
      topFeatures: [
        { feature: "Alpha/Theta Power Ratio < 0.6", weight: 0.44, timeRange: "1.0s - 4.5s" },
        { feature: "Occipital Peak Slowing", weight: 0.28, timeRange: "1.5s - 3.8s" },
        { feature: "Mean Voltage Variance Reduction", weight: 0.16, timeRange: "2.0s - 4.0s" },
      ],
      faithfulnessScore: 0.84,
      computeTimeMs: 365,
    },
  },
  "EEG-1042-A": {
    SHAP: {
      method: "SHAP",
      naturalLanguageSummary:
        "SHAP analysis indicates stable, low-magnitude feature contributions uniformly distributed across all frequency bands and channels, confirming a Normal baseline rhythm.",
      topFeatures: [
        { feature: "Uniform 10Hz Alpha Rhythm", weight: 0.12, timeRange: "0.0s - 5.0s" },
        { feature: "Stable Symmetrical Amplitude", weight: 0.08, timeRange: "0.0s - 5.0s" },
        { feature: "Absence of Paroxysmal Spikes", weight: 0.06, timeRange: "0.0s - 5.0s" },
      ],
      faithfulnessScore: 0.96,
      computeTimeMs: 380,
    },
    "Grad-CAM": {
      method: "Grad-CAM",
      naturalLanguageSummary:
        "Grad-CAM feature map displays flat, homogeneous activation across all convolutional layers, with no localized spatial-temporal heat focal points.",
      topFeatures: [
        { feature: "Flat Baseline Activation Map", weight: 0.10, timeRange: "0.0s - 5.0s" },
        { feature: "Symmetrical Spatial Distribution", weight: 0.08, timeRange: "0.0s - 5.0s" },
        { feature: "Low Layer 3 Gradient Energy", weight: 0.05, timeRange: "0.0s - 5.0s" },
      ],
      faithfulnessScore: 0.92,
      computeTimeMs: 170,
    },
    LIME: {
      method: "LIME",
      naturalLanguageSummary:
        "LIME local linear perturbation models show no dominant localized positive or negative coefficients, aligning with a physiological physiological state.",
      topFeatures: [
        { feature: "Baseline Voltage Uniformity", weight: 0.11, timeRange: "0.0s - 5.0s" },
        { feature: "Normal Peak Alpha Energy", weight: 0.09, timeRange: "0.0s - 5.0s" },
        { feature: "Bounded Spectral Variance", weight: 0.06, timeRange: "0.0s - 5.0s" },
      ],
      faithfulnessScore: 0.88,
      computeTimeMs: 310,
    },
  },
};

// Model & XAI Comparison Matrix Data
export const MOCK_COMPARISON_METRICS: XaiComparisonMetric[] = [
  {
    criterion: "Faithfulness (AOPC)",
    shapRating: "High",
    gradcamRating: "Medium",
    limeRating: "Medium",
    shapScore: 94,
    gradcamScore: 82,
    limeScore: 78,
    description: "Measures how accurately the explanation reflects the true underlying deep neural network decision function when key features are masked.",
  },
  {
    criterion: "Local Stability & Consistency",
    shapRating: "High",
    gradcamRating: "High",
    limeRating: "Medium",
    shapScore: 91,
    gradcamScore: 88,
    limeScore: 72,
    description: "Evaluates explanation variance under small input perturbations or ambient signal noise.",
  },
  {
    criterion: "Human / Clinician Interpretability",
    shapRating: "Medium",
    gradcamRating: "High",
    limeRating: "High",
    shapScore: 76,
    gradcamScore: 92,
    limeScore: 89,
    description: "Assess how intuitively a neurologist or clinician can map the output onto known EEG physiological artifacts and rhythms.",
  },
  {
    criterion: "Computational Latency (Speed)",
    shapRating: "Low",
    gradcamRating: "High",
    limeRating: "Medium",
    shapScore: 45, // lower score = slower speed
    gradcamScore: 95,
    limeScore: 68,
    description: "Time required to compute feature attribution per 5-second 4-channel EEG segment.",
  },
  {
    criterion: "Temporal Resolution Precision",
    shapRating: "High",
    gradcamRating: "Medium",
    limeRating: "Medium",
    shapScore: 88,
    gradcamScore: 75,
    limeScore: 80,
    description: "Ability to isolate transient paroxysmal spike events down to sub-second windows.",
  },
];

// Mock Clinical Reports Storage
let MOCK_REPORTS: ClinicalReport[] = [
  {
    id: "REP-2026-0803",
    patientId: "P-1077",
    patientName: "Patient B",
    patientAge: 58,
    patientSex: "F",
    eegSampleId: "EEG-1077-A",
    generatedAt: "2026-08-03T11:20:00Z",
    prediction: {
      label: "Epileptic",
      confidence: 0.941,
      probabilities: { Normal: 0.038, Epileptic: 0.941, Alzheimers: 0.021 },
    },
    primaryXaiMethod: "SHAP",
    xaiSummary: "SHAP attributes 68.4% of the decision to the 2.0s–3.6s window, coinciding with high-amplitude spike-and-slow-wave discharge on Fp1 and Fp2.",
    clinicianNotes: "Correlates with patient clinical presentation of paroxysmal loss of consciousness. Recommend neurologist consultation and long-term ambulatory EEG video monitoring.",
    verifiedBy: "Dr. S. Raza, MD (Attending Neurologist)",
  },
];

// Asynchronous Mock API Functions with realistic artificial delay
export async function getPatients(): Promise<Patient[]> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return [...MOCK_PATIENTS];
}

export async function getPatientById(id: string): Promise<Patient | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_PATIENTS.find((p) => p.id === id);
}

export async function getEegSample(sampleId: string): Promise<EegSample> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const sample = MOCK_SAMPLES[sampleId];
  if (!sample) {
    // Return default sample if not found
    return MOCK_SAMPLES["EEG-1077-A"];
  }
  return sample;
}

export async function getExplanation(
  sampleId: string,
  method: XaiMethod
): Promise<XaiExplanation> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const sampleExplanations = MOCK_EXPLANATIONS[sampleId] || MOCK_EXPLANATIONS["EEG-1077-A"];
  return sampleExplanations[method];
}

export async function runInferencePipeline(
  sampleName: string,
  fileSizeMb: number,
  onProgress?: (stage: string, percent: number) => void
): Promise<{ patient: Patient; sample: EegSample }> {
  // Simulate step-by-step pipeline execution
  if (onProgress) onProgress("Uploading EEG Signal", 20);
  await new Promise((r) => setTimeout(r, 600));

  if (onProgress) onProgress("Preprocessing (Filtering & Normalization)", 45);
  await new Promise((r) => setTimeout(r, 700));

  if (onProgress) onProgress("Deep Learning Model Inference", 75);
  await new Promise((r) => setTimeout(r, 800));

  if (onProgress) onProgress("Computing XAI Feature Attributions", 95);
  await new Promise((r) => setTimeout(r, 600));

  const newId = `P-${Math.floor(1200 + Math.random() * 800)}`;
  const newSampleId = `EEG-${newId}-A`;

  // Create new simulated analysis
  const newPatient: Patient = {
    id: newId,
    name: sampleName || `Uploaded Patient (${newId})`,
    age: 45,
    sex: "M",
    eegSampleId: newSampleId,
    recordedAt: new Date().toISOString(),
    prediction: {
      label: "Epileptic",
      confidence: 0.925,
      probabilities: { Normal: 0.045, Epileptic: 0.925, Alzheimers: 0.030 },
    },
    primaryChannel: "Fp1",
    clinicalNotes: "Uploaded live signal analysis. Distinct paroxysmal spike transients observed in frontal derivations.",
  };

  const newSample: EegSample = {
    id: newSampleId,
    patientId: newId,
    durationSeconds: 5.0,
    samplingRateHz: 256,
    channels: ["Fp1", "Fp2", "Cz", "O1"],
    dataPoints: generateSyntheticWaveform("EEG-1077-A"),
    anomalyRegion: {
      startSec: 2.0,
      endSec: 3.6,
      description: "Automated detector flagged high-amplitude spike-wave discharge.",
    },
  };

  MOCK_PATIENTS.unshift(newPatient);
  MOCK_SAMPLES[newSampleId] = newSample;
  MOCK_EXPLANATIONS[newSampleId] = MOCK_EXPLANATIONS["EEG-1077-A"];

  return { patient: newPatient, sample: newSample };
}

export async function getReports(): Promise<ClinicalReport[]> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return [...MOCK_REPORTS];
}

export async function saveReport(report: ClinicalReport): Promise<ClinicalReport> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const existingIdx = MOCK_REPORTS.findIndex((r) => r.id === report.id);
  if (existingIdx >= 0) {
    MOCK_REPORTS[existingIdx] = report;
  } else {
    MOCK_REPORTS.unshift(report);
  }
  return report;
}

export async function getComparisonMetrics(): Promise<XaiComparisonMetric[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return [...MOCK_COMPARISON_METRICS];
}
