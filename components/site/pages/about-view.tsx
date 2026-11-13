'use client';

import { HeroVideo } from '@/components/site/ui/hero-video';
import React from 'react';
import { useSiteNavigate } from '@/components/site/use-site-navigate';
import {
  BrandFrieze,
  BrandCardLiseret,
  BrandFriezeVertical,
  BrandPatternWatermark,
} from '@/components/site/brand/brand-frieze';
import {
  Compass,
  Layers,
  Wrench,
  CheckCircle,
  MapPin,
  ArrowRight,
  Shield,
  Sprout,
  Award,
  ArrowUpRight,
} from 'lucide-react';

import { TextReveal } from '@/components/site/ui/text-animations';
import { TiltCard } from '@/components/site/ui/tilt-card';

export function AboutView() {
  const onNavigate = useSiteNavigate();
  const steps = [
    {
      num: '01',
      title: 'Diagnostic & Analyse des sols',
      description:
        'Carottages in-situ, analyse pédo-climatique et cartographie GPS des capacités d’infiltration pour anticiper les régimes de mousson extrêmes.',
      icon: Compass,
    },
    {
      num: '02',
      title: 'Ingénierie & Choix des solutions',
      description:
        'Dimensionnement des couches drainantes hyper-filtrantes, sélection des gazons hybrides certifiés et introduction d’espèces xérophiles indigènes.',
      icon: Layers,
    },
    {
      num: '03',
      title: 'Terrassement de haute précision',
      description:
        'Guidage 3D laser au millimètre, mise en place des substrats FiberSoil et incorporation des amendements organiques sans chimie agressive.',
      icon: Wrench,
    },
    {
      num: '04',
      title: 'Accompagnement & Suivi de terrain',
      description:
        'Formation directe des régisseurs locaux, gestion de la ressource en eau par sondes tensiométriques connectées et contrôle continu.',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="bg-[#faf8f5] space-y-0">
      {/* =========================================================================
          FULLSCREEN VIDEO HERO
          ========================================================================= */}
      <section data-header="overlay" className="relative min-h-svh flex flex-col justify-center bg-black text-white overflow-hidden pt-[calc(var(--header-h)+2rem)] pb-10">
        <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
          <HeroVideo src="/videos/landscape_nature.mp4" poster="/videos/landscape_poster.jpg" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center py-12 md:py-16">
          <div className="max-w-3xl space-y-6">
            <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#da8500]">
              HISTOIRE & VISION
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display text-white tracking-tight leading-[1.08] drop-shadow-md">
              <TextReveal
                text="La science du sol au cœur de l’Afrique."
                shimmerWord="l’Afrique"
              />
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed font-body max-w-2xl drop-shadow-sm">
              Ni copier-coller de méthodes tempérées, ni compromis sur la longévité : AGS a été bâtie
              pour donner à l'Afrique la souveraineté technique de ses pelouses de compétition et paysages vivants.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onNavigate('expertises')}
                className="group btn-primary-ags inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#da8500] text-[#512a03] font-bold text-sm hover:bg-[#ea940e] active:scale-95 transition-all shadow-lg shadow-[#da8500]/30 cursor-pointer"
              >
                <span>Explorer nos 2 pôles techniques</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="group btn-secondary-ags inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm backdrop-blur-sm transition-all cursor-pointer"
              >
                <span>Échanger avec nos ingénieurs</span>
                <ArrowUpRight className="w-4 h-4 text-[#da8500] transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-end">
          <div className="italic font-display font-medium text-xs sm:text-sm text-white/70 max-w-md text-right">
            « Ensemble pour une culture locale Forte »
          </div>
        </div>
      </section>

      {/* Story & Genesis */}
      <section className="py-16 md:py-24 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#da8500]">
                NOTRE RAISON D’ÊTRE
              </span>
              <h2 className="text-2xl sm:text-4xl font-display text-[#512a03] tracking-tight leading-snug">
                Bâtir des repères durables pour les générations futures.
              </h2>
              <div className="space-y-4 text-sm md:text-base text-[#4a3a2c] leading-relaxed font-body">
                <p>
                  Trop souvent, les projets de pelouses sportives ou de parcs urbains en Afrique se heurtent
                  à des méthodes inadaptées importées sans ajustement : absence de drainage performant face aux
                  moussons, sélection d’espèces florales trop gourmandes en eau douce, ou manque de suivi technique
                  post-livraison.
                </p>
                <p>
                  <strong>Africa Ground Systems (AGS)</strong> a été créée pour offrir une réponse intégrée et
                  souveraine. En combinant l’expertise agronomique, le génie civil et les technologies de sol les plus
                  éprouvées (FiberSoil, gazons hybrides certifiés, arrosage centralisé), nous créons des espaces qui
                  résistent au temps et à l’intensité des usages.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('expertises')}
                  className="group btn-primary-ags inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#da8500] text-[#512a03] text-xs md:text-sm font-bold hover:bg-[#ea940e] transition-all shadow-md active:scale-95 cursor-pointer font-body"
                >
                  <span>Explorer nos réalisations techniques</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-[#e6dfd5] shadow-lg bg-white group hover:shadow-xl transition-shadow">
                <img
                  loading="lazy"
                  decoding="async"
                  src="https://images.pexels.com/photos/35246303/pexels-photo-35246303.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200"
                  alt="Équipe technique AGS sur le terrain"
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="p-6 bg-[#371b02] text-white flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase font-bold text-[#da8500] tracking-wider mb-1">
                      Signature AGS
                    </div>
                    <div className="text-lg font-display font-bold italic text-white">
                      « Ensemble pour une culture locale Forte »
                    </div>
                  </div>
                  <BrandCardLiseret color="#ffffff" accentColor="#da8500" repeat={2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Phase Method */}
      <section className="py-16 md:py-24 bg-[#f2eee9] border-y border-[#e6dfd5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#da8500]">
              MÉTHODE
            </span>
            <h2 className="text-2xl sm:text-4xl font-display text-[#512a03] tracking-tight mt-1">
              De l’étude préliminaire à la maintenance pérenne
            </h2>
            <p className="text-sm text-[#6b5f54] mt-2 font-body">
              Un processus rigoureux garantissant le respect des délais, des budgets et des certifications normatives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-[#e6dfd5] shadow-xs hover:border-[#da8500]/60 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-display font-black text-[#da8500]">
                      {step.num}
                    </span>
                    <step.icon className="w-6 h-6 text-[#512a03] group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-[#512a03] mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#4a3a2c] leading-relaxed font-body">
                    {step.description}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#e6dfd5]/60">
                  <BrandCardLiseret repeat={2} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Footprint */}
      <section className="py-16 md:py-20 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#da8500]">
                Ancrage Géographique
              </span>
              <h2 className="text-2xl sm:text-3xl font-display text-[#512a03] tracking-tight">
                Deux pôles opérationnels pour rayonner sur tout le continent
              </h2>
              <p className="text-sm text-[#4a3a2c] leading-relaxed font-body">
                Avec nos bureaux techniques et logistiques situés à <strong>Abidjan</strong> (Côte d’Ivoire)
                et à <strong>Dakar</strong> (Sénégal), nos équipes d’ingénieurs, conducteurs de travaux et paysagistes
                se mobilisent avec réactivité sur l’ensemble de l’Afrique de l’Ouest et centrale.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-white border border-[#e6dfd5] shadow-xs hover:-translate-y-1 transition-transform">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#512a03] mb-1">
                    <MapPin className="w-4 h-4 text-[#da8500]" />
                    <span>Abidjan, Côte d’Ivoire</span>
                  </div>
                  <p className="text-xs text-[#6b5f54] font-body">
                    Direction des opérations & Bureau d’études techniques
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#e6dfd5] shadow-xs hover:-translate-y-1 transition-transform">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#512a03] mb-1">
                    <MapPin className="w-4 h-4 text-[#da8500]" />
                    <span>Dakar, Sénégal</span>
                  </div>
                  <p className="text-xs text-[#6b5f54] font-body">
                    Coordination sahélienne & Pépinières régionales
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#371b02] text-white space-y-4 shadow-md">
              <h3 className="text-xl font-display font-bold text-white">
                Vous souhaitez rejoindre nos équipes ou collaborer ?
              </h3>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-body">
                Nous recherchons en permanence des talents engagés : agronomes, conducteurs de travaux,
                géomètres, techniciens d’arrosage et paysagistes passionnés par le développement du continent.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate('recrutement')}
                  className="group btn-primary-ags px-6 py-3 rounded-full bg-[#da8500] text-[#512a03] text-xs font-bold hover:bg-[#ea940e] transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>Découvrir les offres & postuler</span>
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="group btn-secondary-ags px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all cursor-pointer"
                >
                  <span>Contacter la direction</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
