import React, { useState, useEffect } from 'react';
import { XaiComparisonMetric } from '../types';
import { getComparisonMetrics } from '../services/mockApi';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { BarChart3, ShieldCheck, Award, Info, Sparkles } from 'lucide-react';

export const ComparisonPage: React.FC = () => {
  const [metrics, setMetrics] = useState<XaiComparisonMetric[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getComparisonMetrics();
      setMetrics(data);
      setIsLoading(false);
    }
    load();
  }, []);

  const getBadgeStyle = (rating: 'High' | 'Medium' | 'Low') => {
    switch (rating) {
      case 'High':
        return { bg: 'var(--color-status-normal-bg)', color: 'var(--color-status-normal)' };
      case 'Medium':
        return { bg: 'var(--color-status-alzheimers-bg)', color: 'var(--color-status-alzheimers)' };
      case 'Low':
        return { bg: 'var(--color-status-epileptic-bg)', color: 'var(--color-status-epileptic)' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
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
          Research & Academic Defense Evaluation
        </span>
        <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
          Explainable AI (XAI) Method Comparative Analysis
        </h2>
        <p className="text-xs max-w-2xl" style={{ color: 'var(--color-text-secondary)' }}>
          Quantitative and qualitative benchmark comparing SHAP, Grad-CAM, and LIME across faithfulness, local stability, clinical interpretability, and execution speed on EEG time-series signals.
        </p>
      </div>

      {/* Recharts Performance Comparison Bar Chart */}
      <div
        className="p-5 rounded-xl border space-y-4"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
            <h3 className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>
              Quantitative Score Benchmark (0 - 100 Scale)
            </h3>
          </div>
          <span className="text-[11px] font-mono-clinical" style={{ color: 'var(--color-text-muted)' }}>
            Higher Score = Superior Performance
          </span>
        </div>

        <div className="w-full h-72 font-mono-clinical text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metrics} margin={{ top: 10, right: 20, left: -10, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis
                dataKey="criterion"
                tick={{ fill: 'var(--color-text-secondary)', fontSize: 10 }}
                interval={0}
              />
              <YAxis domain={[0, 100]} tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border-strong)',
                  fontSize: '11px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Bar dataKey="shapScore" name="SHAP" fill="var(--color-xai-shap)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="gradcamScore" name="Grad-CAM" fill="var(--color-xai-gradcam)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="limeScore" name="LIME" fill="var(--color-xai-lime)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Evaluation Matrix Table */}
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
            Methodological Comparison Matrix
          </h3>
          <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
            Summary of theoretical trade-offs between game-theoretic, gradient-based, and local surrogate methods.
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead style={{ backgroundColor: 'var(--color-surface-alt)' }}>
              <tr className="border-b font-mono-clinical" style={{ borderColor: 'var(--color-border)' }}>
                <th className="p-3.5 font-bold">Evaluation Criterion</th>
                <th className="p-3.5 font-bold" style={{ color: 'var(--color-xai-shap)' }}>
                  SHAP (Kernel/Deep)
                </th>
                <th className="p-3.5 font-bold" style={{ color: 'var(--color-xai-gradcam)' }}>
                  Grad-CAM
                </th>
                <th className="p-3.5 font-bold" style={{ color: 'var(--color-xai-lime)' }}>
                  LIME
                </th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {metrics.map((m, idx) => {
                const shapStyle = getBadgeStyle(m.shapRating);
                const gradStyle = getBadgeStyle(m.gradcamRating);
                const limeStyle = getBadgeStyle(m.limeRating);

                return (
                  <tr key={idx} className="hover:bg-[var(--color-surface-alt)]">
                    <td className="p-3.5 space-y-0.5">
                      <span className="font-bold block" style={{ color: 'var(--color-text-primary)' }}>
                        {m.criterion}
                      </span>
                      <span className="text-[10px] block" style={{ color: 'var(--color-text-muted)' }}>
                        {m.description}
                      </span>
                    </td>

                    <td className="p-3.5">
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-bold font-mono-clinical"
                        style={{ backgroundColor: shapStyle.bg, color: shapStyle.color }}
                      >
                        {m.shapRating} ({m.shapScore}%)
                      </span>
                    </td>

                    <td className="p-3.5">
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-bold font-mono-clinical"
                        style={{ backgroundColor: gradStyle.bg, color: gradStyle.color }}
                      >
                        {m.gradcamRating} ({m.gradcamScore}%)
                      </span>
                    </td>

                    <td className="p-3.5">
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-bold font-mono-clinical"
                        style={{ backgroundColor: limeStyle.bg, color: limeStyle.color }}
                      >
                        {m.limeRating} ({m.limeScore}%)
                      </span>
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
