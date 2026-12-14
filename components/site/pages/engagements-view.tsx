'use client';

import { assetPath } from '@/lib/asset-path';
import Image from 'next/image';
import { HeroVideo } from '@/components/site/ui/hero-video';
import { headerHeightPx } from '@/components/site/ui/header-offset';
import React, { useState, useEffect, useRef } from 'react';
import { useSiteNavigate } from '@/components/site/use-site-navigate';
import {
  BrandCardLiseret,
  BrandPatternWatermark,
  BrandMotifUnit,
} from '@/components/site/brand/brand-frieze';
import { TextReveal } from '@/components/site/ui/text-animations';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  // Domain-specific action icons
  Funnel as Filter,
  Droplet,
  Droplets,
  FileCheck,
  Leaf,
  Trees,
  Mountain,
  HardHat,
  Compass,
  Sun,
  Home,
  Handshake,
  GraduationCap,
  Briefcase,
  Award,
} from 'lucide-react';

interface ActionItem {
  text: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface PillarData {
  num: string;
  roman: string;
  title: string;
  accroche: string;
  texte: string;
  actions: ActionItem[];
  image: string;
  alt: string;
}

export function EngagementsView() {
  const onNavigate = useSiteNavigate();
  const [activePillar, setActivePillar] = useState<number>(0);
  const [isSectionInView, setIsSectionInView] = useState<boolean>(false);
  const pillarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);

  const pillars: PillarData[] = [
    {
      num: '01',
      roman: 'I',
      title: 'Exigence Qualité & Normes Internationales',
      accroche: 'La rigueur technique comme signature',
      texte:
        'Chaque projet est conçu pour satisfaire aux critères d’homologation les plus stricts. Nous refusons les compromis sur les matériaux et procédons à des tests systématiques de planimétrie laser, de restitution d’énergie et de perméabilité in-situ.',
      actions: [
        { text: 'Contrôle granulométrique des sables et substrats', icon: Filter },
        { text: 'Tests d’infiltration d’eau in-situ', icon: Droplets },
        { text: 'Traçabilité complète des semences, engrais organiques et liants', icon: FileCheck },
        { text: 'Garantie de parfaite conformité aux cahiers des charges', icon: ShieldCheck },
      ],
      image: '/images/engagements/pilier_01_qualite_laser_1794310997950.jpg',
      alt: "Ingénieure réalisant un contrôle laser de planimétrie sur une couche de nivellement d'infrastructure sportive",
    },
    {
      num: '02',
      roman: 'II',
      title: 'Protection des Sols, de l’Eau & Biodiversité',
      accroche: 'Préserver le vivant pour bâtir dans le temps',
      texte:
        'L’aménagement ne doit pas appauvrir les territoires. Nos ingénieurs favorisent les espèces végétales indigènes adaptées au Sahel et aux côtes tropicales, conçoivent des réseaux d’arrosage pilotés par capteurs tensiométriques et réhabilitent les sols érodés.',
      actions: [
        { text: 'Économie de 35% à 50% de la ressource en eau', icon: Droplet },
        { text: 'Zéro produit phytosanitaire agressif : biocontrôle et fertilisation organique', icon: Leaf },
        { text: 'Restauration de la mycorhization et de la matière organique des sols', icon: Trees },
        { text: 'Stabilisation des berges et des talus par génie végétal vivant', icon: Mountain },
      ],
      image: '/images/engagements/pilier_02_sols_eau_biodiv_1794311001020.jpg',
      alt: "Équipe d'ingénieurs agronomes inspectant un réseau d'irrigation tensiométrique et des sols vivants tropicaux",
    },
    {
      num: '03',
      roman: 'III',
      title: 'Santé & Sécurité de nos Compagnons',
      accroche: 'La prévention au cœur de chaque chantier',
      texte:
        'Nos équipes sur le terrain sont notre plus grande richesse. AGS applique un protocole QSE (Qualité, Sécurité, Environnement) rigoureux : port obligatoire des EPI, quarts d’heure sécurité hebdomadaires et vigilance renforcée sur les engins lourds.',
      actions: [
        { text: 'Objectif permanent de Zéro Accident de travail', icon: HardHat },
        { text: 'Formation continue à la manipulation des engins de nivellement laser', icon: Compass },
        { text: 'Gestion des fortes chaleurs : adaptation des horaires et hydratation garantie', icon: Sun },
        { text: 'Installations de vie de chantier décentes et respectueuses des compagnons', icon: Home },
      ],
      image: '/images/engagements/pilier_03_securite_compagnons_1794311001543.jpg',
      alt: "Briefing de sécurité matinal avec les compagnons et le chef de chantier en EPI devant des engins lourds",
    },
    {
      num: '04',
      roman: 'IV',
      title: 'Développement Local & Transmission des Savoirs',
      accroche: 'Faire grandir les compétences de la jeunesse africaine',
      texte:
        'Nous croyons profondément en l’émergence d’une filière africaine d’ingénierie des sols et du sport. Sur chaque chantier, nous recrutons localement et formons des techniciens qui deviennent les garants de l’entretien pérenne des équipements.',
      actions: [
        { text: 'Partenariats avec les pépinières et fournisseurs locaux à Abidjan et Dakar', icon: Handshake },
        { text: 'Transmission des savoirs en arrosage automatisé et conduite d’engins', icon: GraduationCap },
        { text: 'Création d’emplois stables et valorisation des savoir-faire du territoire', icon: Briefcase },
        { text: 'Accompagnement des maîtres d’ouvrage pour la gestion post-livraison', icon: Award },
      ],
      image: '/images/engagements/pilier_04_transmission_jeunesse_1794311000383.jpg',
      alt: "Transmission de savoirs techniques entre un maître compagnon expérimenté et une jeune apprentie ingénieure",
    },
  ];

  const pillarsContainerRef = useRef<HTMLDivElement | null>(null);

  // IntersectionObserver to display the sidebar progress bar ONLY while inside the 4 pillars container
  useEffect(() => {
    if (!pillarsContainerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionInView(entry.isIntersecting);
      },
      { threshold: 0.02, rootMargin: '-40px 0px -40px 0px' }
    );
    observer.observe(pillarsContainerRef.current);
    return () => observer.disconnect();
  }, []);

  // Synchronized scroll spy on pure CSS sticky stack
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!pillarsContainerRef.current) {
            ticking = false;
            return;
          }

          const baseStickyTop = headerHeightPx() + 24;
          let currentActive = 0;

          pillarRefs.current.forEach((el, index) => {
            if (!el) return;
            const targetStickyTop = baseStickyTop + index * 14;
            const rect = el.getBoundingClientRect();
            // When the card reaches its sticky position on screen
            if (rect.top <= targetStickyTop + 40) {
              currentActive = index;
            }
          });

          setActivePillar(currentActive);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPillar = (index: number) => {
    const target = pillarRefs.current[index];
    if (target) {
      const baseStickyTop = headerHeightPx() + 24;
      const targetStickyTop = baseStickyTop + index * 14;
      const rect = target.getBoundingClientRect();
      const targetPosition = window.scrollY + rect.top - targetStickyTop;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="bg-[#faf8f5] space-y-0 text-[#512a03]">
      {/* =========================================================================
          SECTION 1 — HERO VIDÉO
          ========================================================================= */}
      <section data-header="overlay" className="relative min-h-svh flex flex-col justify-between bg-black text-white overflow-hidden pt-[calc(var(--header-h)+2rem)] pb-8">
        <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
          <HeroVideo src="/videos/environnement-hydraulique.mp4" poster="/images/preview-environnement-hydraulique.jpg" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center py-12 md:py-16">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#da8500]">
              ENGAGEMENTS
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display text-white tracking-tight leading-[1.08] drop-shadow-md">
              <TextReveal
                text="Bâtir pour durer, sans épuiser la terre."
                shimmerWord="durer,"
              />
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed font-body max-w-2xl drop-shadow-sm">
              Sobriété hydrique par capteurs tensiométriques, intrants biologiques, sécurité
              rigoureuse de nos compagnons et transfert structuré de compétences aux talents locaux.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#cadre-operationnel"
                className="group btn-primary-ags inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#da8500] text-[#512a03] font-bold text-sm hover:bg-[#ea940e] active:scale-95 transition-all shadow-lg shadow-[#da8500]/30 cursor-pointer"
              >
                <span>Découvrir nos 4 piliers</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>

              <button
                onClick={() => onNavigate('contact')}
                className="group btn-secondary-ags inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm backdrop-blur-sm transition-all cursor-pointer"
              >
                <span>Consulter notre charte QSE</span>
                <ArrowUpRight className="w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-end text-xs text-white/75 pb-2">
          <div className="italic font-display font-medium text-xs sm:text-sm text-white/85 text-right">
            « Préserver le sol vivant pour bâtir dans le temps »
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 — NOTRE CONVICTION PROFONDE
          ========================================================================= */}
      <section className="relative min-h-[85vh] lg:min-h-screen flex flex-col justify-center py-16 sm:py-20 bg-[#512A03] text-[#FFF6E2] overflow-hidden border-t-2 border-[#da8500]/30">
        <BrandPatternWatermark color="#da8500" opacity={0.035} />

        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#da8500]/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#371b02] blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8 sm:space-y-10 my-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#da8500]/25 pb-5">
            <div className="space-y-0.5">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-[#da8500]">
                NOTRE VISION
              </span>
              <div className="text-xs text-[#FFF6E2]/60 font-body">
                Manifeste opérationnel & engagement sociétal
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <BrandCardLiseret color="#FFF6E2" accentColor="#da8500" repeat={2} />
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute -top-8 -left-5 sm:-left-10 text-6xl sm:text-8xl font-display font-black text-[#da8500]/20 select-none pointer-events-none leading-none"
              aria-hidden="true"
            >
              “
            </div>

            <blockquote className="relative z-10 text-xl sm:text-2xl md:text-3xl lg:text-[2.35rem] font-display font-medium leading-[1.32] sm:leading-[1.28] tracking-tight text-[#FFF6E2]">
              « La véritable{' '}
              <span className="text-[#DA8500] font-bold">performance d’un aménagement</span> se
              mesure à ce qu’il transmet au territoire : de la{' '}
              <span className="text-[#DA8500] font-bold">fierté pour la jeunesse</span>, des{' '}
              <span className="text-[#DA8500] font-bold">emplois pérennes</span> et des{' '}
              <span className="text-[#DA8500] font-bold">écosystèmes renforcés</span>. »
            </blockquote>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm font-body border-t border-[#da8500]/20">
            <div className="text-sm sm:text-base font-display text-[#FFF6E2]/90 tracking-wide">
              — Direction Générale, Africa Ground Systems
            </div>

            <div className="flex items-center gap-2 text-xs text-[#da8500] font-mono tracking-wider uppercase">
              <ShieldCheck className="w-4 h-4 text-[#da8500]" />
              <span>Vision Panafricaine Durable</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3 — CADRE OPÉRATIONNEL AGS (NOS PILIERS)
          - Barre de progression latérale à droite active uniquement lors du défilement dans CETTE section
          - Cartes positionnées en sticky à top-[110px] pour passer TOUJOURS sous le header (z-[60])
          - Défilement vertical complet du contenu de chaque pilier avant superposition du suivant
          ========================================================================= */}
      <section
        id="cadre-operationnel"
        ref={sectionRef}
        className="bg-[#faf8f5] relative pb-4 sm:pb-6 pt-2 sm:pt-4"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-5 sm:pb-6">
          <div className="max-w-3xl space-y-2.5">
            <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#da8500]">
              CADRE OPÉRATIONNEL AGS
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-display font-bold text-[#512a03] tracking-tight leading-[1.15]">
              Quatre engagements non-négociables sur chaque chantier
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#6b5f54] leading-relaxed font-body">
              Chaque intervention d'Africa Ground Systems s'inscrit dans un protocole d'ingénierie
              intransigeant, vérifié par des mesures in-situ et piloté par la transmission des compétences.
            </p>
          </div>
        </div>

        {/* Barre de progression latérale fixe à droite : APPARAÎT SEULEMENT DANS LA SECTION CADRE OPÉRATIONNEL */}
        <aside
          className={`fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-4 p-3 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white shadow-xl select-none transition-all duration-300 ${
            isSectionInView
              ? 'opacity-100 pointer-events-auto translate-x-0'
              : 'opacity-0 pointer-events-none translate-x-8'
          }`}
          aria-label="Navigation des engagements"
        >
          <div className="text-[10px] font-mono font-bold text-[#da8500]">
            0{activePillar + 1}/04
          </div>
          <div className="relative flex flex-col items-center gap-4 py-1">
            <div className="absolute top-1 bottom-1 w-[2px] bg-white/20" />
            {pillars.map((_, pIdx) => {
              const isCurrent = activePillar === pIdx;
              const isPassed = activePillar > pIdx;

              return (
                <button
                  key={pIdx}
                  onClick={() => scrollToPillar(pIdx)}
                  className="relative z-10 w-4 h-4 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#da8500] group"
                  title={`Aller au pilier 0${pIdx + 1}`}
                >
                  <div
                    className={`rounded-full transition-all duration-300 ${
                      isCurrent
                        ? 'w-3.5 h-3.5 bg-[#da8500] ring-4 ring-[#da8500]/30 shadow-md scale-110'
                        : isPassed
                        ? 'w-2.5 h-2.5 bg-white'
                        : 'w-2 h-2 bg-white/40 group-hover:bg-white/70'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <div className="text-[9px] font-mono uppercase tracking-widest text-white/60 [writing-mode:vertical-lr] rotate-180">
            AGS PILIERS
          </div>
        </aside>

        {/* Piliers en superposition progressive (Stacking Cards façon Bouygues Construction) */}
        <div ref={pillarsContainerRef} className="relative w-full px-3 sm:px-5 lg:px-8 space-y-24 sm:space-y-32 pb-20">
          {pillars.map((pillar, index) => {
            const zIndex = 10 + index * 5;
            const isBehind = activePillar > index;
            // Incremental sticky offset creates the visible stacked tabs of previous cards (Bouygues style)
            // 86 px = header AI Studio (68) + 18 : même écart sous le header principal.
            const stickyOffsetPx = 18 + index * 14;

            return (
              <div
                key={pillar.num}
                ref={(el) => {
                  pillarRefs.current[index] = el;
                }}
                style={{
                  top: `calc(var(--header-h) + ${stickyOffsetPx}px)`,
                  zIndex: zIndex,
                }}
                className={`sticky w-full rounded-3xl overflow-hidden bg-[#241303] border border-white/10 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-all duration-500 ease-out will-change-transform ${
                  isBehind ? 'scale-[0.985] brightness-[0.85]' : 'scale-100 brightness-100'
                }`}
              >
                {/* 1. Image de fond plein écran */}
                <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
                  {/* Photo locale optimisée (formats et tailles adaptés à l'écran). */}
                  <Image
                    src={assetPath(pillar.image)}
                    alt={pillar.alt}
                    fill
                    sizes="(min-width: 1280px) 1280px, 100vw"
                    className="w-full h-full object-cover object-center scale-105"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/55" />
                  <div className="absolute inset-0 bg-black/35" />
                </div>

                {/* 2. Contenu harmonieux et aéré : pleine largeur, actions centrées et positionnées plus près du bas */}
                <div className="relative z-10 w-full p-6 sm:p-8 md:p-9 lg:px-12 lg:py-10 flex flex-col justify-between h-[calc(100vh-130px)] max-h-[800px] min-h-[540px] text-white">
                  {/* Top: Numéro du pilier & Liseret */}
                  <div className="flex items-center justify-between shrink-0 w-full">
                    <span className="px-3.5 py-1.5 rounded-lg bg-[#da8500] text-[#512a03] font-mono text-xs font-black tracking-widest shadow-md">
                      PILIER {pillar.num}
                    </span>
                    <BrandCardLiseret repeat={2} color="#ffffff" accentColor="#da8500" />
                  </div>

                  {/* Bloc Milieu : Surtitre, Titre & Description du pilier */}
                  <div className="my-auto py-2 w-full max-w-5xl space-y-2.5">
                    <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[#da8500]">
                      {pillar.accroche}
                    </div>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold tracking-tight text-white drop-shadow-md leading-[1.14]">
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm md:text-base text-white/95 leading-relaxed font-body max-w-4xl drop-shadow-sm pt-0.5">
                      {pillar.texte}
                    </p>
                  </div>

                  {/* Bloc Bas : Actions concrètes agrandies, texte centré, pleine largeur avec marge réduite vers le bas */}
                  <div className="w-full shrink-0 pt-2 pb-1 space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#da8500] font-bold text-center sm:text-left">
                      Actions concrètes et mesurables
                    </div>

                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                      {pillar.actions.map((act, actIdx) => {
                        const IconComponent = act.icon;
                        return (
                          <div
                            key={actIdx}
                            className="p-4 sm:p-4.5 rounded-2xl bg-black/50 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center text-center gap-2.5 hover:bg-black/70 hover:border-[#da8500]/70 transition-all shadow-lg group min-h-[105px] sm:min-h-[115px]"
                          >
                            <div className="shrink-0 w-8 h-8 rounded-xl bg-[#da8500] text-[#512a03] flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-110">
                              <IconComponent className="w-4 h-4 stroke-[2.5]" />
                            </div>
                            <span className="text-xs sm:text-sm text-white font-medium font-body leading-snug max-w-[95%]">
                              {act.text}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4 — SLOGAN & VALEUR FONDATRICE
          ========================================================================= */}
      <section className="relative min-h-[75vh] lg:min-h-[85vh] flex flex-col justify-center py-12 sm:py-16 bg-[#FFF6E2] text-[#512A03] overflow-hidden border-t-2 border-[#512a03]/10">
        <BrandPatternWatermark color="#512a03" opacity={0.03} />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6 sm:space-y-8 my-auto">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#da8500]" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-[#da8500]">
              IDENTITÉ COLLECTIVE & VALEUR FONDATRICE
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-tight text-[#512a03] leading-[1.06]">
              Ensemble pour une{' '}
              <span className="relative inline-block text-[#DA8500] underline decoration-[#512A03]/25 decoration-wavy decoration-2">
                culture locale
              </span>{' '}
              Forte
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-4 border-t border-[#512a03]/15 items-center">
            <div className="md:col-span-8">
              <p className="text-sm sm:text-lg md:text-xl text-[#512a03]/85 font-body leading-relaxed font-normal">
                Une boussole partagée par l’ensemble de nos ingénieurs, techniciens et compagnons
                sur chaque chantier.
              </p>
            </div>

            <div className="md:col-span-4 flex items-center md:justify-end gap-3 text-xs font-mono text-[#6b5f54]">
              <BrandMotifUnit color="#512a03" accentColor="#da8500" width={48} height={18} />
              <span>Abidjan · Dakar</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5 — CTA FINAL (PASSER À L'ACTION)
          ========================================================================= */}
      <section className="relative min-h-[80vh] lg:min-h-screen flex flex-col justify-center py-16 sm:py-20 bg-[#512A03] text-[#FFF6E2] overflow-hidden border-t-2 border-[#da8500]/40">
        <BrandPatternWatermark color="#da8500" opacity={0.04} />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center space-y-6 my-auto">
          <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#da8500]">
            PASSER À L’ACTION
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-[#FFF6E2] tracking-tight leading-[1.12]">
            Construisons ensemble des projets qui ont du sens.
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-[#FFF6E2]/80 max-w-xl mx-auto leading-relaxed font-body">
            Présentez-nous votre contexte, vos exigences de calendrier et vos ambitions. Nos ingénieurs
            vous répondent avec une première note de cadrage technique.
          </p>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('contact')}
              className="group btn-primary-ags w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full bg-[#DA8500] hover:bg-[#ea940e] text-[#512A03] font-bold text-sm md:text-base transition-all shadow-lg shadow-[#da8500]/25 cursor-pointer font-body active:scale-95"
            >
              <span>PARLER DE MON PROJET</span>
              <ArrowUpRight className="w-5 h-5 text-[#512A03] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              onClick={() => onNavigate('realisations')}
              className="group btn-secondary-ags w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[#FFF6E2] font-semibold text-sm md:text-base backdrop-blur-sm transition-all cursor-pointer font-body"
            >
              <span>Découvrir nos réalisations</span>
              <ArrowRight className="w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
