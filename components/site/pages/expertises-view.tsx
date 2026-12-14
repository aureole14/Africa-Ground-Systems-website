'use client';

import { assetPath } from '@/lib/asset-path';
import { HeroVideo } from '@/components/site/ui/hero-video';
import React, { useEffect, useState } from 'react';
import { useSiteNavigate } from '@/components/site/use-site-navigate';
import {
  BrandCardLiseret,
  BrandPatternWatermark,
} from '@/components/site/brand/brand-frieze';
import { expertisesData, type ExpertisePoleId } from '@/data/site/expertises';
import { TextReveal } from '@/components/site/ui/text-animations';
import { TiltCard } from '@/components/site/ui/tilt-card';
import {
  Trophy,
  Leaf,
  Tractor,
  CheckCircle2,
  Cpu,
  Building,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  ChevronDown,
  Compass,
} from 'lucide-react';

/** Sous-expertise ouverte par défaut à la sélection de chaque pôle. */
const DEFAULT_SUB: Record<ExpertisePoleId, string> = {
  sport: 'terrains-de-sport',
  'paysage-environnement': 'pepiniere-genie-vegetal',
  'materiels-equipements': '',
};

/** Préfixe des références techniques affichées dans les fiches. */
const REF_PREFIX: Record<ExpertisePoleId, string> = {
  sport: 'SPT',
  'paysage-environnement': 'PYS',
  'materiels-equipements': 'MAT',
};

/** Légende de l'image du bandeau de chaque pôle. */
const IMAGE_CAPTION: Record<ExpertisePoleId, string> = {
  sport: 'Pelouses sportives de haut niveau',
  'paysage-environnement': 'Aménagements et pépinière tropicale',
  'materiels-equipements': 'Matériels & équipements',
};

/**
 * Ancres utilisées par le carrousel de la page d'accueil (projet principal)
 * et par les fiches de cette page : pôle et spécialité à ouvrir.
 */
const HASH_TARGETS: Record<string, { pole: ExpertisePoleId; sub: string }> = {
  'infrastructures-sportives': { pole: 'sport', sub: 'terrains-de-sport' },
  'paysage-espaces-verts': { pole: 'paysage-environnement', sub: 'espaces-paysagers-exception' },
  'pepiniere-genie-vegetal': { pole: 'paysage-environnement', sub: 'pepiniere-genie-vegetal' },
  'environnement-hydraulique': { pole: 'paysage-environnement', sub: 'espaces-naturels-hydraulique' },
  'materiels-equipements': { pole: 'materiels-equipements', sub: '' },
  ...Object.fromEntries(
    expertisesData.flatMap((pole) => [
      [pole.id, { pole: pole.id, sub: DEFAULT_SUB[pole.id] }],
      ...pole.subExpertises.map((sub) => [sub.id, { pole: pole.id, sub: sub.id }]),
    ])
  ),
};

const POLE_TABS: { id: ExpertisePoleId; label: string; icon: typeof Trophy }[] = [
  { id: 'sport', label: 'Pôle 01 — Infrastructures sportives', icon: Trophy },
  { id: 'paysage-environnement', label: 'Pôle 02 — Paysage & Environnement', icon: Leaf },
  { id: 'materiels-equipements', label: 'Pôle 03 — Matériels & équipements', icon: Tractor },
];

export function ExpertisesView() {
  const onNavigate = useSiteNavigate();
  const [activePoleId, setActivePoleId] = useState<ExpertisePoleId>('sport');
  const [expandedSubId, setExpandedSubId] = useState<string>('terrains-de-sport');

  // Ouvre le pôle et la spécialité demandés par l'ancre de l'URL
  // (ex. /expertises#materiels-equipements depuis l'accueil).
  useEffect(() => {
    const applyHash = () => {
      const target = HASH_TARGETS[decodeURIComponent(window.location.hash.slice(1))];
      if (!target) return;
      setActivePoleId(target.pole);
      setExpandedSubId(target.sub);
      window.requestAnimationFrame(() => {
        document.getElementById('details-expertises')?.scrollIntoView({ block: 'start' });
      });
    };
    const frame = window.requestAnimationFrame(applyHash);
    window.addEventListener('hashchange', applyHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', applyHash);
    };
  }, []);

  const currentPole =
    expertisesData.find((p) => p.id === activePoleId) || expertisesData[0];

  const handleToggleSub = (id: string) => {
    setExpandedSubId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="bg-[#faf8f5] space-y-0">
      {/* =========================================================================
          FULLSCREEN VIDEO HERO (Punchy Title, Clean Floating Citation)
          ========================================================================= */}
      <section data-header="overlay" className="relative min-h-svh flex flex-col justify-between bg-black text-white overflow-hidden pt-[calc(var(--header-h)+2rem)] pb-8">
        {/* Fullscreen Background Video - Sports Engineering & Turf Science */}
        <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
          <HeroVideo src="/videos/expertises-terrains-sport.mp4" poster="/videos/expertises-terrains-sport_poster.jpg" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center py-12 md:py-16">
          <div className="max-w-3xl space-y-5">
            {/* Ultra-short Kicker */}
            <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#da8500]">
              EXPERTISES
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display text-white tracking-tight leading-[1.08] drop-shadow-md">
              <TextReveal
                text="L’ingénierie des sols vivants & du sport d’élite."
                shimmerWord="sport d’élite"
              />
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed font-body max-w-2xl drop-shadow-sm">
              Terrains de compétition certifiés FIFA & World Athletics, parcours de golf de prestige,
              aménagement paysager tropical et stabilisation hydrologique face aux fortes moussons.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#details-expertises"
                className="group btn-primary-ags inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#da8500] text-[#512a03] font-bold text-sm hover:bg-[#ea940e] active:scale-95 transition-all shadow-lg shadow-[#da8500]/30 cursor-pointer"
              >
                <span>Explorer les 3 pôles techniques</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>

              <button
                onClick={() => onNavigate('contact')}
                className="group btn-secondary-ags inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm backdrop-blur-sm transition-all cursor-pointer"
              >
                <span>Solliciter un cahier des charges</span>
                <ArrowUpRight className="w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean Signature Line - Citations preserved on the right, no clunky left text */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-end text-xs text-white/75 pb-2">
          <div className="italic font-display font-medium text-xs sm:text-sm text-white/85 text-right">
            « La précision millimétrique au service de la performance »
          </div>
        </div>
      </section>

      {/* POLE TAB SWITCHER (Segmented Pill Controls) */}
      <section id="details-expertises" className="py-6 bg-[#faf8f5] border-b border-[#e6dfd5] sticky top-(--header-h) z-30 shadow-xs backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* 3 pôles : la barre défile horizontalement si l'écran est trop étroit. */}
            <div className="flex items-center p-1.5 rounded-full bg-[#f2eee9] border border-[#e6dfd5] w-full sm:w-auto max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shadow-xs">
              {POLE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActivePoleId(tab.id);
                    setExpandedSubId(DEFAULT_SUB[tab.id]);
                  }}
                  aria-pressed={activePoleId === tab.id}
                  className={`flex-1 sm:flex-initial shrink-0 flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs md:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activePoleId === tab.id
                      ? 'bg-[#512a03] text-white shadow-sm'
                      : 'text-[#512a03] hover:text-[#da8500]'
                  }`}
                >
                  <tab.icon className="w-4 h-4 text-[#da8500]" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="hidden xl:flex max-w-[16rem] items-center gap-2 text-xs text-[#6b5f54] font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#da8500]" />
              <span>Conforme aux normes FIFA, World Athletics et standards agro-écologiques</span>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVE POLE CONTENT */}
      <section className="py-14 md:py-20 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Pole Banner with 3D elevation */}
          <TiltCard
            maxTilt={3}
            scale={1.01}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 md:p-10 rounded-2xl border border-[#e6dfd5] shadow-sm relative overflow-hidden"
          >
            <BrandPatternWatermark className="top-0 right-0 w-80 h-80 text-[#da8500]/8" />
            <div className="lg:col-span-7 space-y-4 relative z-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#da8500]">
                  {currentPole.eyebrow}
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-display text-[#512a03] tracking-tight">
                {currentPole.title}
              </h2>
              <p className="text-sm md:text-base text-[#4a3a2c] leading-relaxed font-body">
                {currentPole.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('contact')}
                  className="group btn-primary-ags inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#da8500] text-[#512a03] text-xs md:text-sm font-bold hover:bg-[#ea940e] transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>Demander un devis pour ce pôle</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
                <button
                  onClick={() => onNavigate('realisations')}
                  className="group btn-secondary-ags inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#f2eee9] hover:bg-[#e6dfd5] text-[#512a03] text-xs md:text-sm font-semibold transition-all cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover:rotate-45" />
                  <span>Voir les réalisations liées</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative z-10">
              <div className="rounded-2xl overflow-hidden h-64 sm:h-72 border border-[#e6dfd5] shadow-xs relative group">
                <img
                  loading="lazy"
                  decoding="async"
                  src={assetPath(currentPole.image)}
                  alt={currentPole.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white text-xs font-semibold drop-shadow-sm">
                  {IMAGE_CAPTION[activePoleId]}
                </div>
              </div>
            </div>
          </TiltCard>

          {/* =========================================================================
              INTERACTIVE ACCORDION: Structured, scannable & uncluttered
              ========================================================================= */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e6dfd5] pb-4">
              <div>
                <h3 className="text-lg sm:text-xl font-display font-bold text-[#512a03]">
                  Fiches techniques détaillées du {currentPole.title.toLowerCase()}
                </h3>
                {currentPole.subExpertises.length > 0 && (
                  <p className="text-xs text-[#6b5f54] font-body mt-0.5">
                    Cliquez sur une spécialité pour déplier ses protocoles d’exécution, technologies et applications.
                  </p>
                )}
              </div>
              <div className="text-xs font-mono text-[#da8500] font-bold">
                {currentPole.subExpertises.length > 0
                  ? `${currentPole.subExpertises.length} SPÉCIALITÉS`
                  : 'EN PRÉPARATION'}
              </div>
            </div>

            {/* Accordion List */}
            <div className="space-y-3.5">
              {/* TODO(AGS) : pôle sans fiche technique publiée (voir data/site/expertises.ts). */}
              {currentPole.subExpertises.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#e6dfd5] bg-white p-6 sm:p-8 text-center">
                  <p className="text-sm sm:text-base font-display text-[#512a03]">Contenu en préparation</p>
                </div>
              )}
              {currentPole.subExpertises.map((sub, index) => {
                const isExpanded = expandedSubId === sub.id;

                return (
                  <div
                    key={sub.id}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isExpanded
                        ? 'bg-white border-[#da8500]/60 shadow-lg ring-1 ring-[#da8500]/20'
                        : 'bg-white hover:bg-[#fbf9f6] border-[#e6dfd5] shadow-xs'
                    }`}
                  >
                    {/* Accordion Header (Clickable) */}
                    <button
                      type="button"
                      onClick={() => handleToggleSub(sub.id)}
                      className="w-full p-5 sm:p-6 text-left flex items-start sm:items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                      aria-expanded={isExpanded}
                    >
                      <div className="flex items-start sm:items-center gap-4 sm:gap-6 flex-1 min-w-0">
                        {/* Number Index with Accent */}
                        <div
                          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center font-display font-bold text-sm sm:text-base shrink-0 transition-colors ${
                            isExpanded
                              ? 'bg-[#512a03] text-[#da8500]'
                              : 'bg-[#f2eee9] text-[#6b5f54]'
                          }`}
                        >
                          0{index + 1}
                        </div>

                        <div className="flex-1 min-w-0 space-y-1">
                          <div>
                            <h4
                              className={`text-base sm:text-lg font-display font-bold truncate transition-colors ${
                                isExpanded ? 'text-[#da8500]' : 'text-[#512a03]'
                              }`}
                            >
                              {sub.title}
                            </h4>
                          </div>

                          <p className="text-xs sm:text-sm text-[#6b5f54] truncate font-body">
                            {sub.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Right Chevron & Status */}
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden md:inline-block text-[11px] font-mono text-[#6b5f54] uppercase">
                          {isExpanded ? 'Réduire' : 'Détails'}
                        </span>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                            isExpanded
                              ? 'bg-[#da8500] text-white rotate-180'
                              : 'bg-[#f2eee9] text-[#512a03]'
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </div>
                      </div>
                    </button>

                    {/* Accordion Expandable Content */}
                    {isExpanded && (
                      <div className="px-5 pb-6 sm:px-6 sm:pb-8 pt-2 border-t border-[#f0eae1] animate-fadeIn">
                        {/* Liseret graphic motif */}
                        <div className="mb-5 flex items-center justify-between">
                          <BrandCardLiseret repeat={3} color="#512a03" accentColor="#da8500" />
                          <span className="text-[11px] font-mono text-[#6b5f54] uppercase tracking-wider">
                            RÉF : AGS-{REF_PREFIX[activePoleId]}-0{index + 1}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                          {/* Left Column: Description & Prestations */}
                          <div className="lg:col-span-7 space-y-5">
                            <p className="text-xs sm:text-sm text-[#4a3a2c] leading-relaxed font-body">
                              {sub.description}
                            </p>

                            <div className="space-y-3 pt-2">
                              <div className="text-xs font-bold text-[#512a03] uppercase tracking-wider">
                                Prestations & Cahier des charges :
                              </div>
                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4a3a2c] font-body">
                                {sub.features.map((feat, i) => (
                                  <li key={i} className="flex items-start gap-2 bg-[#fbf9f6] p-2.5 rounded-xl border border-[#e6dfd5]/60">
                                    <CheckCircle2 className="w-4 h-4 text-[#da8500] shrink-0 mt-0.5" />
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Right Column: Technologies, Applications & CTA */}
                          <div className="lg:col-span-5 space-y-5 bg-[#faf8f5] p-5 rounded-2xl border border-[#e6dfd5]">
                            {/* Technologies */}
                            <div className="space-y-2">
                              <div className="flex items-center gap-1.5 text-xs font-bold text-[#512a03] uppercase tracking-wider">
                                <Cpu className="w-3.5 h-3.5 text-[#da8500]" />
                                <span>Technologies & Ingrédients :</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {sub.technologies.map((tech, i) => (
                                  <span
                                    key={i}
                                    className="text-[11px] font-semibold text-[#512a03] bg-white px-2.5 py-1 rounded-lg border border-[#e6dfd5] shadow-2xs"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Applications */}
                            <div className="space-y-2 pt-2 border-t border-[#e6dfd5]">
                              <div className="flex items-center gap-1.5 text-xs font-bold text-[#512a03] uppercase tracking-wider">
                                <Building className="w-3.5 h-3.5 text-[#da8500]" />
                                <span>Domaines d’application :</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {sub.applications.map((app, i) => (
                                  <span
                                    key={i}
                                    className="text-[11px] text-[#4a3a2c] bg-white/80 px-2.5 py-1 rounded-lg border border-[#e6dfd5]/70"
                                  >
                                    {app}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Direct Action */}
                            <div className="pt-2">
                              <button
                                onClick={() => onNavigate('contact')}
                                className="group btn-brown-ags w-full py-2.5 rounded-xl text-[#512a03] hover:text-[#fff6e2] text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                              >
                                <span className="relative z-10">Consulter pour cette spécialité</span>
                                <ArrowUpRight className="relative z-10 w-3.5 h-3.5 text-[#da8500] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Banner */}
      <section className="py-14 bg-[#371b02] text-white relative overflow-hidden">
        <BrandPatternWatermark className="top-0 right-10 w-96 h-96 text-white/5" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-display text-white">
              Besoin d’un cahier des charges technique ou d’un dimensionnement ?
            </h3>
            <p className="text-xs sm:text-sm text-white/85 font-body">
              Nos ingénieurs examinent la faisabilité de votre sol et vous proposent la solution la plus pérenne.
            </p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="group btn-primary-ags px-7 py-3.5 rounded-full bg-[#da8500] text-[#512a03] font-bold text-xs md:text-sm hover:bg-[#ea940e] transition-all shadow-md active:scale-95 whitespace-nowrap cursor-pointer inline-flex items-center gap-2"
          >
            <span>Échanger avec un ingénieur AGS</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
