import React, { useState, useMemo } from 'react';
import { 
  Shield, Users, TrendingUp, Brain, Sliders, AlertTriangle, 
  CheckCircle, BarChart2, Mail, Search, Award, HelpCircle, ChevronRight 
} from 'lucide-react';

// --- DATA MOCK (Simulée pour le comportement dynamique du Dashboard) ---
const DASHBOARD_DATA = {
  sensibilisation: {
    title: "Sensibilisation",
    tension: "Ignorance / Dissonance cognitive",
    targetState: "Curiosité stimulée",
    channels: [
      { id: 'seo', name: 'SEO / Articles de Blog', form: 'Éducative / Inbound' },
      { id: 'linkedin_ads', name: 'LinkedIn Ads', form: 'Technique / Expertise' }
    ],
    metrics: {
      seo: {
        business: [{ label: "ROI du SEO", value: "340%", trend: "+12%" }, { label: "Impact CAC", value: "-15%", trend: "-4%" }],
        psycho: [{ label: "Taux de Conv. Lead", value: "2.1%", trend: "+0.3%" }, { label: "Temps de lecture moyen", value: "4m 12s", trend: "+45s" }],
        tech: [{ label: "Impressions Google", value: "120K", trend: "+18%" }, { label: "CTR Moyen", value: "3.4%", trend: "+0.5%" }],
        alert: { type: "success", text: "Le SEO sur-performe. L'intérêt intellectuel de la cible est capturé, le temps de lecture valide la pertinence du sujet." }
      },
      linkedin_ads: {
        business: [{ label: "ROI Global", value: "110%", trend: "-5%" }, { label: "Pipeline Initié", value: "45K €", trend: "+10K€" }],
        psycho: [{ label: "Taux de Conv. Page", value: "0.4%", trend: "-0.8%" }, { label: "Score d'Attention", value: "22%", trend: "-5%" }],
        tech: [{ label: "CTR LinkedIn", value: "1.9%", trend: "+0.4%" }, { label: "Coût Par Clic (CPC)", value: "4.20 €", trend: "+0.80€" }],
        alert: { type: "warning", text: "Alerte Alignement : Le CTR technique est excellent (l'accroche plaît), mais le taux de conversion psychologique s'effondre sur la landing page. La promesse n'est pas tenue à l'atterrissage." }
      }
    }
  },
  consideration: {
    title: "Considération",
    tension: "Anxiété de la perte / Méfiance",
    targetState: "Confiance rationalisée",
    channels: [
      { id: 'email_nurturing', name: 'Email Automation', form: 'Commerciale / Performance' }
    ],
    metrics: {
      email_nurturing: {
        business: [{ label: "Pipeline Qualifié", value: "180K €", trend: "+24%" }, { label: "Win Rate Prévisionnel", value: "28%", trend: "+3%" }],
        psycho: [{ label: "Taux de Clic Démo", value: "8.5%", trend: "+1.2%" }, { label: "Raccourcissement Cycle", value: "-14 jours", trend: "-2j" }],
        tech: [{ label: "Taux de Délivrabilité", value: "99.2%", trend: "+0.1%" }, { label: "Taux d'Ouverture", value: "42.5%", trend: "+4%" }],
        alert: { type: "success", text: "La séquence d'emailing technique rassure efficacement. L'anxiété baisse, les demandes de démonstration sont en hausse constante." }
      }
    }
  },
  achat: { title: "Achat", tension: "Pic de stress de l'engagement", targetState: "Soulagement transactionnel", channels: [], metrics: {} },
  retention: { title: "Rétention", tension: "Remords de l'acheteur (Buyer's remorse)", targetState: "Validation de la valeur", channels: [], metrics: {} },
  ambassade: { title: "Ambassade", tension: "Recherche de validation sociale / Statut", targetState: "Alignement identitaire", channels: [], metrics: {} }
};

export default function DashboardApp() {
  const [activeStep, setActiveStep] = useState('sensibilisation');
  const [selectedChannelId, setSelectedChannelId] = useState('linkedin_ads');

  const stepData = DASHBOARD_DATA[activeStep];

  // Gestion du changement d'étape pour forcer la sélection d'un canal existant
  const handleStepChange = (stepKey) => {
    setActiveStep(stepKey);
    const nextStepData = DASHBOARD_DATA[stepKey];
    if (nextStepData.channels && nextStepData.channels.length > 0) {
      setSelectedChannelId(nextStepData.channels[0].id);
    } else {
      setSelectedChannelId('');
    }
  };

  // Extraction dynamique des données courantes
  const currentMetrics = useMemo(() => {
    if (!selectedChannelId || !stepData.metrics[selectedChannelId]) return null;
    return stepData.metrics[selectedChannelId];
  }, [stepData, selectedChannelId]);

  const currentChannelInfo = useMemo(() => {
    return stepData.channels.find(c => c.id === selectedChannelId) || null;
  }, [stepData, selectedChannelId]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased">
      {/* --- TOP NAV BAR --- */}
      <header className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">VantEdge Core</h1>
            <p className="text-xs text-slate-400">Framework d'Analyse Psycho-Comm & Cycles Clients</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-md text-sm text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Données synchronisées (BigQuery & CRM)</span>
        </div>
      </header>

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        
        {/* --- 1. NAVIGATION HORIZONTALE : LE CYCLE DE VIE --- */}
        <section className="bg-slate-950 border border-slate-800 rounded-xl p-2 shadow-xl">
          <nav className="grid grid-cols-5 gap-2">
            {Object.keys(DASHBOARD_DATA).map((key) => {
              const step = DASHBOARD_DATA[key];
              const isActive = activeStep === key;
              return (
                <button
                  key={key}
                  onClick={() => handleStepChange(key)}
                  className={`p-4 rounded-lg text-left transition-all ${
                    isActive 
                      ? 'bg-indigo-600/10 border-2 border-indigo-500 text-white shadow-md shadow-indigo-950' 
                      : 'border border-transparent hover:bg-slate-900 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">Étape</div>
                  <div className="font-bold flex items-center justify-between">
                    <span>{step.title}</span>
                    <ChevronRight className={`w-4 h-4 text-slate-600 transition-transform ${isActive ? 'rotate-90 text-indigo-400' : ''}`} />
                  </div>
                </button>
              );
            })}
          </nav>
        </section>

        {/* --- CONTEXTE PSYCHOLOGIQUE DE L'ÉTAPE SÉLECTIONNÉE --- */}
        <section className="bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <Brain className="w-5 h-5 text-indigo-400 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-semibold text-slate-300">Cartographie Psychologique de la cible</h3>
              <div className="flex flex-wrap gap-2 mt-1.5">
                <span className="text-xs bg-rose-500/10 border border-rose-500/20 text-rose-400 px-2.5 py-1 rounded-full font-mono">
                  Tension : {stepData.tension}
                </span>
                <span className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-full font-mono">
                  Objectif Mental : {stepData.targetState}
                </span>
              </div>
            </div>
          </div>

          {/* FILTRE SÉLECTEUR DE CANAL & FORME */}
          {stepData.channels.length > 0 && (
            <div className="flex items-center space-x-3 bg-slate-950 p-2 border border-slate-800 rounded-lg">
              <Sliders className="w-4 h-4 text-slate-400" />
              <select 
                value={selectedChannelId} 
                onChange={(e) => setSelectedChannelId(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-md px-3 py-1 focus:outline-none focus:border-indigo-500"
              >
                {stepData.channels.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              {currentChannelInfo && (
                <span className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700">
                  Forme : {currentChannelInfo.form}
                </span>
              )}
            </div>
          )}
        </section>

        {/* --- GESTION DE L'ABSENCE DE DONNÉES / MVP LIMITATIONS --- */}
        {!currentMetrics ? (
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-12 text-center">
            <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold">Données non modélisées pour ce MVP</h3>
            <p className="text-slate-400 max-w-md mx-auto text-sm mt-1">
              La méthodologie s'applique parfaitement ici. Connectez vos API (HubSpot, Google Analytics, Typeform) pour peupler automatiquement ces 3 niveaux de KPI.
            </p>
          </div>
        ) : (
          <>
            {/* --- 2. STRUCTURE VERTICALE EN 3 NIVEAUX DE KPI --- */}
            <div className="space-y-6">
              
              {/* NIVEAU 1 : VUE DIRECTION (KPI BUSINESS) */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-md relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                <div className="flex items-center space-x-2 text-emerald-400 mb-4">
                  <TrendingUp className="w-5 h-5" />
                  <h2 className="text-sm font-bold uppercase tracking-wider">Niveau 1 : Impact Financier & Business (Direction)</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {currentMetrics.business.map((m, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
                      <div className="text-xs text-slate-400 font-medium mb-1">{m.label}</div>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-bold tracking-tight text-white">{m.value}</span>
                        <span className={`text-xs font-semibold ${m.trend.startsWith('-') && !m.label.includes('CAC') ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {m.trend}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* NIVEAU 2 : VUE PSYCHOLOGIQUE (COMPORTEMENT CLIENT) */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-md relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                <div className="flex items-center space-x-2 text-indigo-400 mb-4">
                  <Users className="w-5 h-5" />
                  <h2 className="text-sm font-bold uppercase tracking-wider">Niveau 2 : Indicateurs Comportementaux & Confiance (Psychologie)</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {currentMetrics.psycho.map((m, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
                      <div className="text-xs text-slate-400 font-medium mb-1">{m.label}</div>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-bold tracking-tight text-white">{m.value}</span>
                        <span className="text-xs text-emerald-400 font-semibold">{m.trend}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* NIVEAU 3 : VUE LOGISTIQUE / TECHNIQUE (PERFORMANCE OUTIL) */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-md relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-slate-600"></div>
                <div className="flex items-center space-x-2 text-slate-400 mb-4">
                  <BarChart2 className="w-5 h-5" />
                  <h2 className="text-sm font-bold uppercase tracking-wider">Niveau 3 : Mesures Logistiques & Brutes (Infrastructure / Canal)</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {currentMetrics.tech.map((m, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
                      <div className="text-xs text-slate-400 font-medium mb-1">{m.label}</div>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-bold tracking-tight text-white">{m.value}</span>
                        <span className="text-xs text-slate-400 font-semibold">{m.trend}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* --- 3. MODULE DE DIAGNOSTIC AUTOMATIQUE (IA ALERTE) --- */}
            <section className={`border rounded-xl p-5 shadow-lg flex items-start space-x-4 transition-all ${
              currentMetrics.alert.type === 'warning' 
                ? 'bg-amber-950/20 border-amber-500/30 text-amber-200' 
                : 'bg-emerald-950/10 border-emerald-500/30 text-emerald-200'
            }`}>
              <div className="mt-0.5 flex-shrink-0">
                {currentMetrics.alert.type === 'warning' ? (
                  <AlertTriangle className="w-6 h-6 text-amber-400" />
                ) : (
                  <CheckCircle className="w-6 h-6 text-emerald-400" />
                )}
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold uppercase tracking-wide">
                  {currentMetrics.alert.type === 'warning' ? 'Alerte Diagnostic Système' : 'Analyse de Cohérence Optimale'}
                </h4>
                <p className="text-sm leading-relaxed opacity-90 font-mono">
                  {currentMetrics.alert.text}
                </p>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}