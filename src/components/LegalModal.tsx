/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, Scale, Lock, Building, CreditCard } from 'lucide-react';
import { LegalTab, LegalTabContent } from './LegalContent';

export type { LegalTab };

interface LegalModalProps {
  isOpen: boolean;
  initialTab?: LegalTab;
  onClose: () => void;
}

export default function LegalModal({ isOpen, initialTab = 'cgv', onClose }: LegalModalProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  // Sync tab if modal reopens with a specific tab
  React.useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl bg-[#0D1522] rounded-3xl shadow-2xl border border-slate-800/90 overflow-hidden z-10 my-auto flex flex-col max-h-[90vh] text-slate-100"
        >
          {/* Top subtle gold accent */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B8935A]/50 to-transparent" />

          {/* Header */}
          <div className="bg-[#0D1522] text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#B8935A]/15 border border-[#B8935A]/30 rounded-xl text-[#D4AF37]">
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif-heading text-lg sm:text-xl font-bold text-white leading-tight">
                  Pack Juridique Officiel : Deliverable Engine
                </h3>
                <p className="text-xs text-slate-400 font-sans mt-0.5">
                  Terms of Service (CGV) · Privacy Policy (RGPD) · Refund Policy · Mentions Légales (LCEN)
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white rounded-full p-2 hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Fermer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="bg-[#111A29] border-b border-slate-800 px-4 sm:px-6 flex items-center gap-2 overflow-x-auto shrink-0 font-sans text-xs">
            <button
              onClick={() => setActiveTab('cgv')}
              className={`py-3 px-4 font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'cgv'
                  ? 'border-[#B8935A] text-[#D4AF37] bg-[#0D1522] rounded-t-xl'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>CGV & CGU (/terms)</span>
            </button>

            <button
              onClick={() => setActiveTab('confidentialite')}
              className={`py-3 px-4 font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'confidentialite'
                  ? 'border-[#B8935A] text-[#D4AF37] bg-[#0D1522] rounded-t-xl'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Confidentialité (/privacy)</span>
            </button>

            <button
              onClick={() => setActiveTab('refund')}
              className={`py-3 px-4 font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'refund'
                  ? 'border-[#B8935A] text-[#D4AF37] bg-[#0D1522] rounded-t-xl'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>Remboursement (/refund)</span>
            </button>

            <button
              onClick={() => setActiveTab('mentions')}
              className={`py-3 px-4 font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'mentions'
                  ? 'border-[#B8935A] text-[#D4AF37] bg-[#0D1522] rounded-t-xl'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Building className="h-3.5 w-3.5" />
              <span>Mentions Légales</span>
            </button>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-[#0D1522]">
            <LegalTabContent activeTab={activeTab} />
          </div>

          {/* Footer */}
          <div className="bg-[#0D1522] p-4 sm:p-5 border-t border-slate-800 flex items-center justify-between shrink-0 font-sans text-xs">
            <span className="text-slate-400">
              Deliverable Engine · Pack Juridique Officiel (LCEN, Code de la commande publique, AI Act & RGPD)
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-[#B8935A] hover:bg-[#c49f64] text-[#0D1522] font-bold rounded-full transition-all cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
