import React, { useState, useEffect } from 'react';
import { Patient, EegSample, ClinicalReport } from './types';
import { getPatients, MOCK_PATIENTS } from './services/mockApi';
import { Sidebar, NavTab } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardPage } from './pages/DashboardPage';
import { PatientsPage } from './pages/PatientsPage';
import { PatientDetailPage } from './pages/PatientDetailPage';
import { UploadPage } from './pages/UploadPage';
import { ComparisonPage } from './pages/ComparisonPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('patients'); // Default open to patient detail view per PRD
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState<string>('P-1077'); // PRD Default: P-1077 (Epileptic)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  useEffect(() => {
    async function loadPatients() {
      const data = await getPatients();
      setPatients(data);
    }
    loadPatients();
  }, []);

  const selectedPatient =
    patients.find((p) => p.id === selectedPatientId) || patients[0];

  const handlePipelineComplete = (newPatient: Patient, newSample: EegSample) => {
    setPatients((prev) => [newPatient, ...prev]);
    setSelectedPatientId(newPatient.id);
    setActiveTab('patients'); // Navigate to detail view
  };

  const getTabTitle = (tab: NavTab) => {
    switch (tab) {
      case 'dashboard':
        return 'System Overview & Analytics';
      case 'patients':
        return selectedPatient ? `Patient Analysis — ${selectedPatient.id}` : 'Patient Directory';
      case 'upload':
        return 'EEG Recording Ingestion & Pipeline';
      case 'comparison':
        return 'XAI Model & Method Benchmark';
      case 'reports':
        return 'Verified Clinical Reports';
      case 'settings':
        return 'Pipeline & Model Configuration';
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[var(--color-bg)] text-[var(--color-text-primary)]">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* Header */}
        <Header
          patients={patients}
          selectedPatientId={selectedPatientId}
          onSelectPatient={(id) => setSelectedPatientId(id)}
          activeTabTitle={getTabTitle(activeTab)}
        />

        {/* View Routing Body */}
        <main className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardPage
              patients={patients}
              onSelectPatient={(id) => setSelectedPatientId(id)}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'patients' && selectedPatient && (
            <PatientDetailPage
              patient={selectedPatient}
              onSelectReport={() => setActiveTab('reports')}
            />
          )}

          {activeTab === 'upload' && (
            <UploadPage onPipelineComplete={handlePipelineComplete} />
          )}

          {activeTab === 'comparison' && <ComparisonPage />}

          {activeTab === 'reports' && (
            <ReportsPage
              onSelectPatient={(id) => setSelectedPatientId(id)}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
