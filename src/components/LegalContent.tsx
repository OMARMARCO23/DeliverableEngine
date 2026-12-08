/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  ShieldCheck,
  Lock,
  Building,
  CheckCircle2,
  Mail,
  Server,
  Scale,
  RefreshCw,
  CreditCard
} from 'lucide-react';
import { COMPANY_INFO } from '../data';

export type LegalTab = 'cgv' | 'mentions' | 'confidentialite' | 'refund';

interface LegalTabContentProps {
  activeTab: LegalTab;
}

export function LegalTabContent({ activeTab }: LegalTabContentProps) {
  return (
    <div className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans space-y-6">
      {/* TAB 1: TERMS OF SERVICE / CGV / CGU */}
      {activeTab === 'cgv' && (
        <div className="space-y-6">
          <div className="p-4 bg-[#B8935A]/10 border border-[#B8935A]/30 rounded-2xl text-slate-200 text-xs flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold text-white mb-1">
                CONDITIONS GÉNÉRALES DE VENTE & D’UTILISATION (TERMS OF SERVICE) — DELIVERABLE ENGINE
              </strong>
              Les présentes conditions régissent l'accès et l'utilisation du service numérique Deliverable Engine. Toute commande implique l'acceptation expresse et sans réserve des présentes clauses.
            </div>
          </div>

          <section className="space-y-2.5 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#B8935A]/20 text-[#D4AF37] text-xs flex items-center justify-center font-sans font-bold">1</span>
              Article 1 – Objet du Service
            </h4>
            <p className="text-slate-300">
              <strong>Deliverable Engine</strong> est une plateforme logicielle en ligne fournissant un outil d'assistance à la rédaction et de mise en forme automatisée de documents professionnels (mémoires techniques, propositions d'intervention, dossiers de candidature MAPA, SAD et consultations privées).
            </p>
          </section>

          <section className="space-y-3 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#B8935A]/20 text-[#D4AF37] text-xs flex items-center justify-center font-sans font-bold">2</span>
              Article 2 – Caractère de l'outil et Responsabilité du Soumissionnaire
            </h4>
            <div className="space-y-2 text-slate-300">
              <p>
                <strong className="text-white">Outil d'aide à la décision et à la rédaction :</strong> Le service constitue exclusivement une solution d'assistance automatisée. Les documents générés sont fournis à titre de projet de travail / livrable de synthèse.
              </p>
              <p className="p-3.5 bg-slate-900/90 border border-slate-700/60 rounded-xl text-slate-200">
                <strong className="text-[#D4AF37] block mb-1">Obligation de relecture du client :</strong>
                En vertu des règles de la commande publique (notamment les articles R. 2143-3 et R. 2143-8 du Code de la commande publique), le soumissionnaire/client demeure seul et unique responsable de l'exactitude des informations, des engagements financiers, des moyens humains et des qualifications mentionnés dans son offre finale remise à l'acheteur public ou privé.
              </p>
              <p>
                <strong className="text-white">Absence de garantie de succès :</strong> Deliverable Engine n'est en aucun cas partie aux procédures de mise en concurrence et ne garantit en aucun cas l'attribution ou le gain d'un marché public ou d'un contrat privé.
              </p>
            </div>
          </section>

          <section className="space-y-2.5 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#B8935A]/20 text-[#D4AF37] text-xs flex items-center justify-center font-sans font-bold">3</span>
              Article 3 – Transparence et Intelligence Artificielle (AI Act UE)
            </h4>
            <p className="text-slate-300">
              Conformément à la réglementation européenne sur l'Intelligence Artificielle (AI Act) :
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                Le client est informé que la structuration et la rédaction préliminaire des mémoires techniques font appel à des modèles de traitement automatique du langage naturel (LLM).
              </li>
              <li>
                Le système intègre des protocoles d'assainissement de données (sanitization) pour limiter les erreurs factuelles, mais le document final requiert expressément la validation et signature humaine du client avant tout usage officiel.
              </li>
            </ul>
          </section>

          <section className="space-y-3 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#B8935A]/20 text-[#D4AF37] text-xs flex items-center justify-center font-sans font-bold">4</span>
              Article 4 – Tarifs, Modalités de Paiement et Livraison
            </h4>
            <div className="space-y-2.5 text-slate-300">
              <p>
                <strong className="text-white">Prix :</strong> Le service est facturé à l'acte, au tarif forfaitaire unitaire indiqué sur la page de commande (ex: 29,00 € HT en offre de lancement pour les 500 premiers dossiers, au lieu de 69,00 € HT).
              </p>
              <p>
                <strong className="text-white">Paiement :</strong> Le règlement s'effectue comptant et de manière sécurisée par carte bancaire via notre prestataire de paiement Paddle (Merchant of Record), qui gère la facturation et la TVA applicable.
              </p>
              <p>
                <strong className="text-white">Livraison numérique :</strong> Dès la confirmation du paiement et du traitement des données par l'orchestrateur, le document généré (au format PDF haute définition) est transmis automatiquement par courrier électronique à l'adresse renseignée par le client dans un délai indicatif inférieur à 10 minutes.
              </p>
              <div className="p-3.5 bg-[#B8935A]/15 border border-[#B8935A]/30 rounded-xl text-slate-200">
                <strong className="text-[#D4AF37] block mb-1">
                  Renonciation au droit de rétractation (art. L. 221-28 13° du Code de la consommation) :
                </strong>
                S'agissant d'une prestation de fourniture d'un contenu numérique non fourni sur support matériel dont l'exécution commence immédiatement après validation du paiement avec l'accord exprès du client, ce dernier renonce expressément à son droit de rétractation conformément à l'article L. 221-28 13° du Code de la consommation (applicable aux contrats B2B et consommateurs).
              </div>
            </div>
          </section>

          <section className="space-y-2 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white">
              Garantie Révision 24h & Service Client
            </h4>
            <p className="text-slate-300 text-xs">
              Chaque commande bénéficie d'une garantie d'ajustement : 1 révision ou régénération gratuite est incluse sur simple demande sous 24h ouvrées adressée à notre support : <a href={`mailto:${COMPANY_INFO.supportEmail}`} className="text-[#D4AF37] underline font-mono">{COMPANY_INFO.supportEmail}</a>.
            </p>
          </section>
        </div>
      )}

      {/* TAB 2: MENTIONS LÉGALES */}
      {activeTab === 'mentions' && (
        <div className="space-y-6">
          <div className="p-4 bg-[#B8935A]/10 border border-[#B8935A]/30 rounded-2xl text-slate-200 text-xs flex items-start gap-3">
            <Building className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold text-white mb-1">
                MENTIONS LÉGALES — DELIVERABLE ENGINE
              </strong>
              Informations légales conformes à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN).
            </div>
          </div>

          <section className="space-y-3 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white">
              Éditeur du site
            </h4>
            <div className="space-y-2 text-slate-300">
              <p>
                Le site <strong>Deliverable Engine</strong> est édité par :
              </p>
              <div className="p-3.5 bg-slate-900/90 rounded-xl border border-slate-800 space-y-2 text-xs">
                <p>
                  <strong className="text-white">Édition et Exploitation du Service :</strong><br />
                  Le service en ligne Deliverable Engine est édité et exploité sous la marque commerciale <strong>Deliverable Engine</strong>.
                </p>
                <p className="text-slate-400">
                  Conformément aux dispositions de l'article 6, III-2 de la loi n° 2004-575 du 21 juin 2004 (LCEN), l'exploitant a exercé son droit à l'anonymat légal. Les coordonnées d'identification personnelle ont été régulièrement transmises et sont conservées par l'hébergeur du site.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#D4AF37]" />
              Contact Support & Réclamations
            </h4>
            <p className="text-slate-300">
              Pour toute demande technique, commerciale ou réclamation :
            </p>
            <div className="pt-1">
              <a
                href={`mailto:${COMPANY_INFO.supportEmail}?subject=Contact%20Support%20Deliverable%20Engine`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B8935A] hover:bg-[#a17e47] text-[#1B263B] font-bold text-xs transition-all active:scale-95 cursor-pointer font-mono"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{COMPANY_INFO.supportEmail}</span>
              </a>
            </div>
          </section>

          <section className="space-y-3 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <Server className="h-4 w-4 text-[#D4AF37]" />
              Hébergement & Infrastructure
            </h4>
            <div className="space-y-3 text-slate-300 text-xs">
              <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800">
                <strong className="text-white block font-semibold mb-0.5">
                  Hébergeur d'infrastructure web :
                </strong>
                <span>Cloudflare, Inc. – 101 Townsend St, San Francisco, CA 94107, USA.</span>
              </div>

              <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800">
                <strong className="text-white block font-semibold mb-0.5">
                  Base de données & API :
                </strong>
                <span>Supabase Inc. – Région Europe (AWS eu-central-1, Francfort).</span>
              </div>

              <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800">
                <strong className="text-white block font-semibold mb-0.5">
                  Traitement des paiements sécurisés :
                </strong>
                <span>Paddle (Merchant of Record) – Traitement des paiements sécurisés et facturation internationale.</span>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: PRIVACY POLICY / CONFIDENTIALITÉ & RGPD */}
      {activeTab === 'confidentialite' && (
        <div className="space-y-6">
          <div className="p-4 bg-[#B8935A]/10 border border-[#B8935A]/30 rounded-2xl text-slate-200 text-xs flex items-start gap-3">
            <Lock className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold text-white mb-1">
                POLITIQUE DE CONFIDENTIALITÉ & RGPD (PRIVACY POLICY) — DELIVERABLE ENGINE
              </strong>
              Engagement strict de conformité au Règlement Général sur la Protection des Données (Règlement UE 2016/679).
            </div>
          </div>

          <section className="space-y-3 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white">
              Données collectées et finalité
            </h4>
            <p className="text-slate-300">
              <strong>Deliverable Engine</strong> collecte uniquement les données strictement nécessaires à l'exécution de la prestation demandée :
            </p>
            <ul className="space-y-2 text-slate-300">
              <li className="p-3 bg-slate-900/90 rounded-xl border border-slate-800">
                <strong className="text-white block font-semibold mb-0.5">
                  Données d'identification :
                </strong>
                <span>Adresse email du client (pour la transmission du PDF et le suivi de commande), nom du cabinet/société et coordonnées renseignées.</span>
              </li>
              <li className="p-3 bg-slate-900/90 rounded-xl border border-slate-800">
                <strong className="text-white block font-semibold mb-0.5">
                  Données du projet / DCE :
                </strong>
                <span>Éléments méthodologiques, critères du marché, grilles TJM et informations saisis par l'utilisateur dans le formulaire de génération.</span>
              </li>
              <li className="p-3 bg-slate-900/90 rounded-xl border border-slate-800">
                <strong className="text-white block font-semibold mb-0.5">
                  Données de facturation et paiement :
                </strong>
                <span>Les paiements sont traités de manière sécurisée par notre Merchant of Record, Paddle. Deliverable Engine ne stocke jamais vos numéros de carte bancaire.</span>
              </li>
            </ul>
          </section>

          <section className="space-y-3 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Sécurité et Non-Réutilisation des Données
            </h4>
            <div className="space-y-2.5 text-slate-300">
              <div className="p-3.5 bg-emerald-950/20 border border-emerald-800/40 rounded-xl">
                <strong className="text-emerald-300 block font-semibold mb-1">
                  Confidentialité absolue :
                </strong>
                <p className="text-slate-300 text-xs">
                  Vos données de réponse, méthodologies et grilles tarifaires ne sont jamais revendues, ni utilisées pour entraîner publiquement des modèles d'IA tiers.
                </p>
              </div>

              <div className="p-3.5 bg-slate-900/90 border border-slate-800 rounded-xl">
                <strong className="text-white block font-semibold mb-1">
                  Durée de conservation :
                </strong>
                <p className="text-slate-300 text-xs">
                  Les fichiers PDF générés et stockés dans l'espace sécurisé temporaire sont purgés automatiquement après une durée maximale de <strong>7 jours post-livraison</strong>.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <Scale className="h-4 w-4 text-[#D4AF37]" />
              Vos droits (RGPD)
            </h4>
            <p className="text-slate-300">
              Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, de portabilité et de suppression de vos données personnelles sur simple demande adressée par email à :
            </p>
            <div className="pt-1">
              <a
                href={`mailto:${COMPANY_INFO.supportEmail}?subject=Demande%20Exercice%20Droits%20RGPD`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B8935A] hover:bg-[#a17e47] text-[#1B263B] font-bold text-xs transition-all active:scale-95 cursor-pointer font-mono"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{COMPANY_INFO.supportEmail}</span>
              </a>
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: REFUND POLICY / POLITIQUE DE REMBOURSEMENT */}
      {activeTab === 'refund' && (
        <div className="space-y-6">
          <div className="p-4 bg-[#B8935A]/10 border border-[#B8935A]/30 rounded-2xl text-slate-200 text-xs flex items-start gap-3">
            <CreditCard className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold text-white mb-1">
                POLITIQUE DE REMBOURSEMENT & RÉTRACTATION (REFUND POLICY) — DELIVERABLE ENGINE
              </strong>
              Conditions applicables aux commandes numériques à l'acte (29,00 € HT en offre de lancement) réglées via Paddle.
            </div>
          </div>

          <section className="space-y-2.5 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#B8935A]/20 text-[#D4AF37] text-xs flex items-center justify-center font-sans font-bold">1</span>
              Nature du produit numérique & Droit de rétractation
            </h4>
            <p className="text-slate-300">
              Deliverable Engine fournit un contenu numérique personnalisé (mémoire technique et dossier de réponse RFP au format PDF haute définition), généré automatiquement et transmis par e-mail sous 10 minutes après confirmation du paiement.
            </p>
            <p className="p-3.5 bg-[#B8935A]/15 border border-[#B8935A]/30 rounded-xl text-slate-200 text-xs">
              <strong className="text-[#D4AF37] block mb-1">
                Exécution immédiate (Article L. 221-28 13° du Code de la consommation) :
              </strong>
              Conformément à la législation en vigueur, en cochant la case d'accord exprès avant le paiement, le client demande l'exécution immédiate du service numérique et renonce expressément à son droit de rétractation de 14 jours une fois la génération lancée.
            </p>
          </section>

          <section className="space-y-2.5 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <RefreshCw className="h-4 w-4 text-[#D4AF37]" />
              2. Garantie Révision & Sérénité 24h (incluse)
            </h4>
            <p className="text-slate-300">
              Si une section du livrable généré ne répond pas pleinement aux attentes ou aux exigences du cahier des charges, chaque commande inclut <strong>1 révision ou régénération gratuite sous 24 heures ouvrées</strong>, sans justification requise.
            </p>
          </section>

          <section className="space-y-2.5 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              3. Cas d'éligibilité à un remboursement intégral
            </h4>
            <p className="text-slate-300">
              Un remboursement intégral (100 % du montant réglé) est accordé sans condition dans les situations suivantes :
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                <strong className="text-white">Non-livraison technique :</strong> Le livrable PDF n'a pas été généré ou transmis par notre système après confirmation du paiement (hors erreur d'adresse email saisie ou blocage spam vérifié).
              </li>
              <li>
                <strong className="text-white">Défaut technique majeur :</strong> Le fichier PDF livré est corrompu, illisible ou vide, et le problème n'a pas pu être résolu sous 24 heures ouvrées via une régénération.
              </li>
              <li>
                <strong className="text-white">Double facturation :</strong> Paiement effectué en double pour le même identifiant de dossier (`dossier_id`).
              </li>
            </ul>
          </section>

          <section className="space-y-3 p-5 bg-[#111A29] rounded-2xl border border-slate-800">
            <h4 className="font-serif-heading text-base font-bold text-white flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#D4AF37]" />
              4. Procédure de demande de remboursement
            </h4>
            <p className="text-slate-300">
              Pour demander une révision gratuite ou un remboursement en cas d'anomalie technique, contactez notre support dans un délai de <strong>14 jours calendaires</strong> suivant la transaction en précisant votre adresse email de commande et votre référence de dossier :
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${COMPANY_INFO.supportEmail}?subject=Demande%20de%20remboursement%20-%20Deliverable%20Engine`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B8935A] hover:bg-[#a17e47] text-[#1B263B] font-bold text-xs transition-all active:scale-95 cursor-pointer font-mono"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{COMPANY_INFO.supportEmail}</span>
              </a>
              <span className="text-xs text-slate-400">
                Les remboursements approuvés sont recrédités via Paddle sous 5 à 10 jours ouvrés sur le moyen de paiement d'origine.
              </span>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
