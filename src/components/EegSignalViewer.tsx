import React, { useState } from 'react';
import {
  EegTimePoint,
  ChannelName,
  XaiMethod,
} from '../types';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceArea,
} from 'recharts';
import {
  SlidersHorizontal,
  Eye,
  Activity,
  Maximize2,
  Info,
} from 'lucide-react';

interface EegSignalViewerProps {
  dataPoints: EegTimePoint[];
  selectedChannels?: ChannelName[];
  activeXaiMethod?: XaiMethod | 'ALL';
  anomalyRegion?: {
    startSec: number;
    endSec: number;
    description: string;
  };
  primaryChannel?: ChannelName;
}

export const EegSignalViewer: React.FC<EegSignalViewerProps> = ({
  dataPoints,
  selectedChannels = ['Fp1', 'Fp2', 'Cz', 'O1'],
  activeXaiMethod = 'SHAP',
  anomalyRegion,
  primaryChannel = 'Fp1',
}) => {
  const [activeChannels, setActiveChannels] = useState<Record<ChannelName, boolean>>({
    Fp1: selectedChannels.includes('Fp1'),
    Fp2: selectedChannels.includes('Fp2'),
    Cz: selectedChannels.includes('Cz'),
    O1: selectedChannels.includes('O1'),
  });

  const [showXaiOverlay, setShowXaiOverlay] = useState<boolean>(true);
  const [selectedChannelFocus, setSelectedChannelFocus] = useState<ChannelName | 'ALL'>('ALL');
  const [timeRange, setTimeRange] = useState<[number, number]>([0, 5.0]);

  const toggleChannel = (ch: ChannelName) => {
    setActiveChannels((prev) => ({ ...prev, [ch]: !prev[ch] }));
  };

  const channelColors: Record<ChannelName, string> = {
    Fp1: '#0F6E6A', // Primary teal
    Fp2: '#3E5C76', // Muted slate blue
    Cz: '#B8863A',  // Ochre
    O1: '#526069',  // Slate gray
  };

  const filteredData = dataPoints.filter(
    (d) => d.time >= timeRange[0] && d.time <= timeRange[1]
  );

  return (
    <div
      className="p-5 rounded-xl border flex flex-col gap-4"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
          <div>
            <h3 className="text-sm font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
              Multichannel EEG Waveform & XAI Attribution Overlay
            </h3>
            <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              Sampling Rate: 256 Hz | Scale: ±100 µV | Time Window: {timeRange[0]}s – {timeRange[1]}s
            </span>
          </div>
        </div>

        {/* Channel Toggles */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
            Leads:
          </span>
          {(['Fp1', 'Fp2', 'Cz', 'O1'] as ChannelName[]).map((ch) => {
            const isActive = activeChannels[ch];
            return (
              <button
                key={ch}
                onClick={() => toggleChannel(ch)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono-clinical font-semibold transition-all border ${
                  isActive ? 'shadow-2xs' : 'opacity-40 hover:opacity-75'
                }`}
                style={{
                  backgroundColor: isActive ? 'var(--color-surface-alt)' : 'transparent',
                  borderColor: isActive ? channelColors[ch] : 'var(--color-border)',
                  color: isActive ? channelColors[ch] : 'var(--color-text-muted)',
                }}
              >
                {ch}
              </button>
            );
          })}

          <div className="h-4 w-px bg-[var(--color-border)] mx-1" />

          {/* XAI Overlay Toggle Button */}
          <button
            onClick={() => setShowXaiOverlay(!showXaiOverlay)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
              showXaiOverlay ? 'bg-[var(--color-primary-tint)] text-[var(--color-primary)] border-[var(--color-primary)]' : 'bg-transparent text-[var(--color-text-muted)] border-[var(--color-border)]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>XAI Heatmap {showXaiOverlay ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Anomaly Callout Banner if present */}
      {anomalyRegion && (
        <div
          className="flex items-center justify-between px-3.5 py-2 rounded-lg border text-xs"
          style={{
            backgroundColor: 'var(--color-status-epileptic-bg)',
            borderColor: 'var(--color-status-epileptic)',
            color: 'var(--color-status-epileptic)',
          }}
        >
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0" />
            <span className="font-semibold">
              Detected Anomaly Window ({anomalyRegion.startSec}s – {anomalyRegion.endSec}s):
            </span>
            <span>{anomalyRegion.description}</span>
          </div>
          <button
            onClick={() => setTimeRange([anomalyRegion.startSec - 0.5, anomalyRegion.endSec + 0.5])}
            className="text-[11px] underline font-semibold font-mono-clinical hover:opacity-80"
          >
            Zoom Anomaly
          </button>
        </div>
      )}

      {/* Main Signal Chart Container */}
      <div className="w-full h-80 relative font-mono-clinical">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={filteredData} margin={{ top: 15, right: 15, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={true} />
            <XAxis
              dataKey="time"
              unit="s"
              tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }}
              tickLine={{ stroke: 'var(--color-border)' }}
            />
            <YAxis
              unit="µV"
              domain={[-100, 100]}
              tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }}
              tickLine={{ stroke: 'var(--color-border)' }}
            />

            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const pt = payload[0].payload as EegTimePoint;
                  return (
                    <div
                      className="p-3 rounded-lg border shadow-md text-xs font-mono-clinical space-y-1.5"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border-strong)',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      <div className="font-bold border-b pb-1 text-[11px] flex justify-between gap-4">
                        <span>Time: {label}s</span>
                        <span style={{ color: 'var(--color-primary)' }}>
                          XAI SHAP: {(pt.xaiShap * 100).toFixed(1)}%
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px]">
                        {activeChannels.Fp1 && (
                          <div style={{ color: channelColors.Fp1 }}>
                            Fp1: <span className="font-bold">{pt.Fp1} µV</span>
                          </div>
                        )}
                        {activeChannels.Fp2 && (
                          <div style={{ color: channelColors.Fp2 }}>
                            Fp2: <span className="font-bold">{pt.Fp2} µV</span>
                          </div>
                        )}
                        {activeChannels.Cz && (
                          <div style={{ color: channelColors.Cz }}>
                            Cz: <span className="font-bold">{pt.Cz} µV</span>
                          </div>
                        )}
                        {activeChannels.O1 && (
                          <div style={{ color: channelColors.O1 }}>
                            O1: <span className="font-bold">{pt.O1} µV</span>
                          </div>
                        )}
                      </div>

                      {showXaiOverlay && (
                        <div className="pt-1 border-t text-[10px] space-y-0.5" style={{ color: 'var(--color-text-muted)' }}>
                          <div>SHAP Score: {pt.xaiShap}</div>
                          <div>Grad-CAM: {pt.xaiGradcam}</div>
                          <div>LIME: {pt.xaiLime}</div>
                        </div>
                      )}
                    </div>
                  );
                }
                return null;
              }}
            />

            {/* Anomaly Reference Highlight Box */}
            {anomalyRegion && (
              <ReferenceArea
                x1={anomalyRegion.startSec}
                x2={anomalyRegion.endSec}
                fill="var(--color-status-epileptic-bg)"
                fillOpacity={0.6}
                stroke="var(--color-status-epileptic)"
                strokeDasharray="4 4"
                {...({} as any)}
              />
            )}

            {/* XAI Heatmap Importance Area Background */}
            {showXaiOverlay && activeXaiMethod === 'SHAP' && (
              <Area
                type="monotone"
                dataKey={(d) => d.xaiShap * 80 - 40} // Scaled to Y axis for background heatmap feel
                fill="var(--color-xai-shap)"
                stroke="none"
                fillOpacity={0.25}
                name="SHAP Importance"
              />
            )}

            {showXaiOverlay && activeXaiMethod === 'Grad-CAM' && (
              <Area
                type="monotone"
                dataKey={(d) => d.xaiGradcam * 80 - 40}
                fill="var(--color-xai-gradcam)"
                stroke="none"
                fillOpacity={0.25}
                name="Grad-CAM Importance"
              />
            )}

            {showXaiOverlay && activeXaiMethod === 'LIME' && (
              <Area
                type="monotone"
                dataKey={(d) => d.xaiLime * 80 - 40}
                fill="var(--color-xai-lime)"
                stroke="none"
                fillOpacity={0.25}
                name="LIME Importance"
              />
            )}

            {/* Stacked comparison overlays if requested */}
            {showXaiOverlay && activeXaiMethod === 'ALL' && (
              <>
                <Area
                  type="monotone"
                  dataKey={(d) => d.xaiShap * 60 - 30}
                  fill="var(--color-xai-shap)"
                  stroke="none"
                  fillOpacity={0.15}
                />
                <Area
                  type="monotone"
                  dataKey={(d) => d.xaiGradcam * 60 - 30}
                  fill="var(--color-xai-gradcam)"
                  stroke="none"
                  fillOpacity={0.15}
                />
              </>
            )}

            {/* EEG Lead Voltage Lines */}
            {activeChannels.Fp1 && (
              <Line
                type="monotone"
                dataKey="Fp1"
                stroke={channelColors.Fp1}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
                name="Fp1 Lead"
              />
            )}
            {activeChannels.Fp2 && (
              <Line
                type="monotone"
                dataKey="Fp2"
                stroke={channelColors.Fp2}
                strokeWidth={1.8}
                dot={false}
                name="Fp2 Lead"
              />
            )}
            {activeChannels.Cz && (
              <Line
                type="monotone"
                dataKey="Cz"
                stroke={channelColors.Cz}
                strokeWidth={1.8}
                dot={false}
                name="Cz Lead"
              />
            )}
            {activeChannels.O1 && (
              <Line
                type="monotone"
                dataKey="O1"
                stroke={channelColors.O1}
                strokeWidth={1.8}
                dot={false}
                name="O1 Lead"
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Range Slider & Zoom Controls */}
      <div className="flex items-center justify-between text-xs pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5" style={{ color: 'var(--color-text-muted)' }} />
          <span className="text-[11px] font-medium" style={{ color: 'var(--color-text-muted)' }}>
            Time Window Range:
          </span>
          <button
            onClick={() => setTimeRange([0, 5.0])}
            className={`px-2 py-0.5 rounded-sm border font-mono-clinical ${
              timeRange[0] === 0 && timeRange[1] === 5.0 ? 'bg-[var(--color-primary-tint)] border-[var(--color-primary)] font-bold' : ''
            }`}
          >
            Full (0.0s - 5.0s)
          </button>
          <button
            onClick={() => setTimeRange([1.5, 4.0])}
            className={`px-2 py-0.5 rounded-sm border font-mono-clinical ${
              timeRange[0] === 1.5 && timeRange[1] === 4.0 ? 'bg-[var(--color-primary-tint)] border-[var(--color-primary)] font-bold' : ''
            }`}
          >
            Mid-Window (1.5s - 4.0s)
          </button>
        </div>

        <div className="flex items-center gap-3 font-mono-clinical text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: 'var(--color-xai-shap)' }} />
            <span>SHAP</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: 'var(--color-xai-gradcam)' }} />
            <span>Grad-CAM</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: 'var(--color-xai-lime)' }} />
            <span>LIME</span>
          </div>
        </div>
      </div>
    </div>
  );
};
