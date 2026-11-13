'use client';

import { HeroVideo } from '@/components/site/ui/hero-video';
import React, { useState } from 'react';
import { useSiteNavigate } from '@/components/site/use-site-navigate';
import {
  BrandFrieze,
  BrandCardLiseret,
  BrandPatternWatermark,
} from '@/components/site/brand/brand-frieze';
import { BeforeAfterSlider } from '@/components/site/ui/before-after-slider';
import { projectsData, Project } from '@/data/site/projects';
import { TextReveal, TextShimmer } from '@/components/site/ui/text-animations';
import { TiltCard } from '@/components/site/ui/tilt-card';
import { ProjectModal } from '@/components/site/ui/project-modal';
import {
  MapPin,
  Calendar,
  ArrowUpRight,
  Sparkles,
  SlidersHorizontal,
  Award,
  Sprout,
  Compass,
} from 'lucide-react';

export function ProjectsView() {
  const onNavigate = useSiteNavigate();
  // Fiche technique d'un projet (auparavant gérée dans App.tsx d'AI Studio).
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const onOpenProject = (project: Project) => setSelectedProject(project);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Toutes les réalisations' },
    { id: 'sport', label: 'Infrastructures sportives' },
    { id: 'golf-equestre', label: 'Golf & Équestre' },
    { id: 'paysage', label: 'Espaces paysagers' },
    { id: 'environnement', label: 'Environnement & Hydraulique' },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const marqueeWithBeforeAfter =
    projectsData.find((p) => p.beforeImage && p.afterImage) || projectsData[0];

  const getBadgeStyle = (category: string) => {
    switch (category) {
      case 'sport':
        return 'bg-[#1e40af] text-white';
      case 'paysage':
      case 'environnement':
        return 'bg-[#1e6b37] text-white';
      case 'golf-equestre':
        return 'bg-[#da8500] text-white';
      default:
        return 'bg-[#512a03] text-white';
    }
  };

  return (
    <div className="bg-[#faf8f5] space-y-0">
      {/* =========================================================================
          FULLSCREEN VIDEO HERO (Punchy Title, Clean Floating Citation)
          ========================================================================= */}
      <section data-header="overlay" className="relative min-h-svh flex flex-col justify-between bg-black text-white overflow-hidden pt-[calc(var(--header-h)+2rem)] pb-8">
        {/* Fullscreen Background Video - Completed Projects in Action */}
        <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
          <HeroVideo src="/videos/construction_earthwork-web.mp4" poster="/videos/construction_earthwork_poster.jpg" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center py-12 md:py-16">
          <div className="max-w-3xl space-y-5">
            {/* Ultra-short Kicker */}
            <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#da8500]">
              RÉALISATIONS
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display text-white tracking-tight leading-[1.08] drop-shadow-md">
              <TextReveal
                text="De la latérite brute aux normes FIFA."
                shimmerWord="normes FIFA"
              />
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed font-body max-w-2xl drop-shadow-sm">
              Découvrez nos chantiers emblématiques en Côte d’Ivoire, au Sénégal et dans la sous-région :
              stades de compétition internationale, centres de formation, parcours de golf et parcs paysagers durables.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#catalogue-projets"
                className="group btn-primary-ags inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#da8500] text-[#512a03] font-bold text-sm hover:bg-[#ea940e] active:scale-95 transition-all shadow-lg shadow-[#da8500]/30 cursor-pointer"
              >
                <span>Explorer les fiches techniques</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <button
                onClick={() => onNavigate('contact')}
                className="group btn-secondary-ags inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm backdrop-blur-sm transition-all cursor-pointer"
              >
                <span>Planifier une visite de référence</span>
                <ArrowUpRight className="w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean Signature Line - Citations preserved on the right, no clunky left text */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-end text-xs text-white/75 pb-2">
          <div className="italic font-display font-medium text-xs sm:text-sm text-white/85 text-right">
            « La fiabilité de nos livraisons fonde la confiance de nos maîtres d’ouvrage »
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER HIGHLIGHT SECTION */}
      {marqueeWithBeforeAfter.beforeImage && marqueeWithBeforeAfter.afterImage && (
        <section className="py-14 bg-white border-b border-[#e6dfd5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#da8500] block mb-1">
                  Module Comparatif Interactif
                </span>
                <h2 className="text-2xl sm:text-3xl font-display text-[#512a03] tracking-tight">
                  Avant / Après : la métamorphose en ouvrage de compétition
                </h2>
              </div>
              <div className="text-xs text-[#6b5f54] font-body">
                Projet témoin : <strong>{marqueeWithBeforeAfter.title}</strong> ({marqueeWithBeforeAfter.location})
              </div>
            </div>

            <div className="max-w-4xl mx-auto">
              <BeforeAfterSlider
                beforeImage={marqueeWithBeforeAfter.beforeImage}
                afterImage={marqueeWithBeforeAfter.afterImage}
                beforeLabel="Terrain naturel brut avant travaux"
                afterLabel="Pelouse sportive livrée par AGS"
                aspectRatio="aspect-[16/9]"
              />
            </div>
          </div>
        </section>
      )}

      {/* FILTER CONTROLS & PROJECT GRID */}
      <section id="catalogue-projets" className="py-14 md:py-20 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Interactive filter tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#f2eee9] border border-[#e6dfd5] w-fit shadow-xs">
              <SlidersHorizontal className="w-4 h-4 text-[#6b5f54] ml-2 mr-1 hidden sm:block" />
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2 rounded-lg text-xs md:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-[#512a03] text-white shadow-xs'
                      : 'text-[#512a03] hover:text-[#da8500] hover:bg-white/40'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of Projects with 3D Parallax Tilt */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <TiltCard
                key={project.id}
                maxTilt={4}
                scale={1.015}
                onClick={() => onOpenProject(project)}
                className="group rounded-2xl bg-white border border-[#e6dfd5] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#da8500]/60 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    
                    {/* Thematic category badge with rich colors */}
                    <div className={`absolute top-3 left-3 text-[11px] font-bold px-3 py-1 rounded-full shadow-md ${getBadgeStyle(project.category)}`}>
                      {project.categoryLabel}
                    </div>

                    {project.beforeImage && (
                      <div className="absolute bottom-3 left-3 bg-[#da8500] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                        Avant / Après inclus
                      </div>
                    )}
                    <div className="absolute bottom-3 right-3 bg-white/95 text-[#512a03] p-2 rounded-full shadow-md transition-transform group-hover:scale-110">
                      <ArrowUpRight className="w-4 h-4 text-[#da8500]" />
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#6b5f54]">
                      <span className="flex items-center gap-1 font-body">
                        <MapPin className="w-3.5 h-3.5 text-[#da8500]" />
                        {project.location}, {project.country}
                      </span>
                      <span className="flex items-center gap-1 font-body">
                        <Calendar className="w-3.5 h-3.5 text-[#da8500]" />
                        {project.year}
                      </span>
                    </div>

                    <h3 className="text-lg font-display text-[#512a03] group-hover:text-[#da8500] transition-colors leading-snug font-bold">
                      {project.title}
                    </h3>

                    <p className="text-xs text-[#4a3a2c] leading-relaxed line-clamp-2 font-body">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#e6dfd5] flex items-center justify-between text-xs text-[#6b5f54] font-body">
                  <span>Surface : <strong className="text-[#512a03]">{project.surface}</strong></span>
                  <div className="flex items-center gap-2">
                    <BrandCardLiseret repeat={2} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                    <span className="text-[#da8500] font-bold group-hover:underline">
                      Fiche →
                    </span>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#371b02] text-white relative overflow-hidden">
        <BrandPatternWatermark className="top-0 right-10 w-96 h-96 text-white/5" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4">
          <h3 className="text-2xl font-display text-white">
            Vous souhaitez intégrer votre prochain projet à notre carnet de réalisations ?
          </h3>
          <p className="text-xs sm:text-sm text-white/85 max-w-xl mx-auto font-body">
            Discutez de vos contraintes de sol, de délai et de surface avec nos ingénieurs dès maintenant.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="group btn-primary-ags px-7 py-3.5 rounded-full bg-[#da8500] text-[#512a03] text-xs md:text-sm font-bold hover:bg-[#ea940e] transition-all shadow-md active:scale-95 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Initier un échange de projet</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
      </section>

      {/* Fiche technique du projet */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigateToContact={(projectTitle) => {
          setSelectedProject(null);
          onNavigate('contact', { projet: projectTitle });
        }}
      />
    </div>
  );
}
