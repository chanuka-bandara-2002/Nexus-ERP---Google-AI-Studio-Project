
import React, { useState, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Assistant from './components/Assistant';
import { ModuleType, ERPData } from './types';
import { 
  FinanceModule, 
  HCMModule, 
  SupplyChainModule, 
  ManufacturingModule, 
  CRMModule, 
  ProjectsModule, 
  AnalyticsModule, 
  DocumentsModule, 
  ComplianceModule 
} from './components/ModuleViews';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.DASHBOARD);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Mock global data for AI context
  const erpData: ERPData = useMemo(() => ({
    revenue: [400, 500, 600, 450, 700],
    expenses: [350, 400, 380, 410, 400],
    employees: 1240,
    inventoryValue: 842000,
    openTickets: 12,
    activeProjects: 48,
  }), []);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const renderModule = () => {
    switch (activeModule) {
      case ModuleType.DASHBOARD:
        return <Dashboard isDarkMode={isDarkMode} />;
      case ModuleType.FINANCE:
        return <FinanceModule />;
      case ModuleType.HCM:
        return <HCMModule />;
      case ModuleType.SUPPLY_CHAIN:
        return <SupplyChainModule />;
      case ModuleType.MANUFACTURING:
        return <ManufacturingModule />;
      case ModuleType.CRM:
        return <CRMModule />;
      case ModuleType.PROJECTS:
        return <ProjectsModule />;
      case ModuleType.ANALYTICS:
        return <AnalyticsModule isDarkMode={isDarkMode} />;
      case ModuleType.DOCUMENTS:
        return <DocumentsModule />;
      case ModuleType.COMPLIANCE:
        return <ComplianceModule />;
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[50vh] animate-in fade-in duration-500">
            <div className="p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] shadow-sm text-center">
              <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              </div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{activeModule} Initialization</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Connecting to decentralized database core...</p>
              <div className="mt-6 w-48 h-1 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto overflow-hidden">
                <div className="h-full bg-indigo-600 w-2/3 animate-[progress_2s_ease-in-out_infinite]"></div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <Layout 
      activeModule={activeModule} 
      setActiveModule={setActiveModule}
      onOpenAssistant={() => setIsAssistantOpen(true)}
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      {renderModule()}
      
      <Assistant 
        isOpen={isAssistantOpen} 
        onClose={() => setIsAssistantOpen(false)} 
        context={{
          currentModule: activeModule,
          ...erpData
        }}
      />

      <style>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .recharts-cartesian-grid-horizontal line, .recharts-cartesian-grid-vertical line {
          stroke: var(--grid-color);
        }
        :root { --grid-color: #f1f5f9; }
        .dark { --grid-color: #1e293b; }
      `}</style>
    </Layout>
  );
};

export default App;
