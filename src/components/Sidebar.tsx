import React from 'react';
import {
  LayoutDashboard,
  Users,
  UploadCloud,
  BarChart3,
  FileText,
  Settings,
  Activity,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

export type NavTab = 'dashboard' | 'patients' | 'upload' | 'comparison' | 'reports' | 'settings';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isCollapsed,
  onToggleCollapse,
}) => {
  const navItems = [
    { id: 'dashboard' as NavTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients' as NavTab, label: 'Patient Directory', icon: Users },
    { id: 'upload' as NavTab, label: 'Upload EEG', icon: UploadCloud },
    { id: 'comparison' as NavTab, label: 'Model & XAI Comparison', icon: BarChart3 },
    { id: 'reports' as NavTab, label: 'Clinical Reports', icon: FileText },
    { id: 'settings' as NavTab, label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={`relative flex flex-col h-screen border-r transition-all duration-200 select-none z-20 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Brand Header */}
      <div
        className="flex items-center justify-between px-4 h-16 border-b"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div
            className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
            style={{
              backgroundColor: 'var(--color-primary-tint)',
              color: 'var(--color-primary)',
            }}
          >
            <Activity className="w-5 h-5 stroke-[2.2]" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span
                className="font-bold text-base tracking-tight leading-none"
                style={{ color: 'var(--color-text-primary)' }}
              >
                NeuroXplain
              </span>
              <span
                className="text-[11px] font-medium tracking-wide mt-1"
                style={{ color: 'var(--color-text-muted)' }}
              >
                EEG & XAI Support System
              </span>
            </div>
          )}
        </div>

        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded-md hover:bg-[var(--color-surface-alt)] transition-colors"
          style={{ color: 'var(--color-text-secondary)' }}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive ? 'shadow-xs' : 'hover:bg-[var(--color-surface-alt)]'
              }`}
              style={{
                backgroundColor: isActive ? 'var(--color-primary-tint)' : 'transparent',
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              }}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon
                className={`w-4 h-4 shrink-0 transition-colors ${
                  isActive ? 'stroke-[2.2]' : 'stroke-[1.8]'
                }`}
              />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Footer Info Box */}
      {!isCollapsed && (
        <div
          className="p-3 m-3 rounded-lg border text-xs space-y-2"
          style={{
            backgroundColor: 'var(--color-surface-alt)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--color-primary)' }}>
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>NeuroXNet v2.4-B3</span>
          </div>
          <p className="text-[11px] leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
            Classifier: 1D-CNN + Transformer
            <br />
            XAI: SHAP / Grad-CAM / LIME
          </p>
          <div className="flex items-center gap-2 pt-1 border-t" style={{ borderColor: 'var(--color-border)' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-[10px] font-mono-clinical font-medium" style={{ color: 'var(--color-text-muted)' }}>
              PIPELINE READY
            </span>
          </div>
        </div>
      )}
    </aside>
  );
};
