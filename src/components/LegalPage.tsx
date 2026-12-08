/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft, Scale, FileText, Building, Lock, CreditCard } from 'lucide-react';
import { LegalTab, LegalTabContent } from './LegalContent';

interface LegalPageProps {
  activeTab: LegalTab;
  onSelectTab: (tab: LegalTab) => void;
  onGoHome: () => void;
}

const TAB_CONFIG: Array<{ id: LegalTab; label: string; path: string; icon: React.ReactNode }> = [
  { id: 'cgv', label: 'Conditions Générales (Terms)', path: '/terms', icon: <FileText className="h-3.5 w-3.5" /> },
  { id: 'confidentialite', label: 'Confidentialité & RGPD (Privacy)', path: '/privacy', icon: <Lock className="h-3.5 w-3.5" /> },
  { id: 'refund', label: 'Politique de Remboursement (Refund)', path: '/refund', icon: <CreditCard className="h-3.5 w-3.5" /> },
  { id: 'mentions', label: 'Mentions Légales (LCEN)', path: '/mentions', icon: <Building className="h-3.5 w-3.5" /> }
];

export default function LegalPage({ activeTab, onSelectTab, onGoHome }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-[#0D1522] text-slate-100 font-sans flex flex-col justify-between">
      {/* Header */}
      <header className="bg-[#0D1522]/95 backdrop-blur-md border-b border-slate-800 py-4 px-4 sm:px-8 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-7 h-7 rounded-lg bg-[#B8935A] text-[#0D1522] font-bold flex items-center justify-center text-sm font-serif-heading">
              D
            </div>
            <span className="font-serif-heading text-lg font-bold tracking-tight text-white">
              Deliverable<span className="text-[#B8935A]">Engine</span>
            </span>
          </a>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 px-3.5 py-1.5 rounded-full transition-all cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour à l'accueil
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-8 py-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#B8935A]/15 border border-[#B8935A]/30 rounded-xl text-[#D4AF37]">
            <Scale className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-serif-heading text-2xl sm:text-3xl font-bold text-white">
              Pack Juridique Officiel : Deliverable Engine
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Conditions Générales (Terms of Service) · Confidentialité (Privacy Policy) · Remboursement (Refund Policy) · Mentions Légales
            </p>
          </div>
        </div>

        {/* Route-linked Navigation Tabs */}
        <nav className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-800 text-xs">
          {TAB_CONFIG.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <a
                key={tab.id}
                href={tab.path}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectTab(tab.id);
                }}
                className={`py-2.5 px-4 font-semibold border-b-2 transition-all whitespace-nowrap flex items-center gap-2 ${
                  isActive
                    ? 'border-[#B8935A] text-[#D4AF37] bg-[#111A29] rounded-t-xl'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </a>
            );
          })}
        </nav>

        <LegalTabContent activeTab={activeTab} />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 px-4 text-center text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Deliverable Engine · Pack Juridique Officiel (LCEN, CCP, AI Act & RGPD)</p>
      </footer>
    </div>
  );
}
