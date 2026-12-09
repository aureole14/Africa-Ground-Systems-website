'use client';

import { assetPath } from '@/lib/asset-path';
import React from 'react';
import { createPortal } from 'react-dom';
import { Project } from '@/data/site/projects';
import { X, MapPin, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { BeforeAfterSlider } from '@/components/site/ui/before-after-slider';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigateToContact: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onNavigateToContact }: ProjectModalProps) {
  if (!project) return null;

  // Rendu hors de <main> (portail) : le contenu principal forme un contexte
  // d'empilement (rideau du footer) qui placerait sinon la fenêtre sous le header.
  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-6 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#e6dfd5] shadow-2xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 border border-[#e6dfd5] text-[#512a03] hover:bg-[#512a03] hover:text-white transition-colors cursor-pointer shadow-xs"
          aria-label="Fermer la fiche projet"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category & Location */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#da8500] mb-2 font-body">
          <span>{project.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1 text-[#6b5f54]">
            <MapPin className="w-3.5 h-3.5" />
            {project.location}, {project.country}
          </span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1 text-[#6b5f54]">
            <Calendar className="w-3.5 h-3.5" />
            {project.year}
          </span>
        </div>

        {/* Title in Zocker font */}
        <h2
          id="modal-project-title"
          className="text-2xl md:text-3xl font-display text-[#512a03] tracking-tight leading-tight mb-4"
        >
          {project.title}
        </h2>

        {/* Visual Showcase: Before/After Slider or High-Res Image */}
        <div className="mb-6">
          {project.beforeImage && project.afterImage ? (
            <div>
              <div className="mb-2 text-xs font-semibold text-[#6b5f54] uppercase tracking-wider">
                Comparateur dynamique Avant / Après travaux
              </div>
              <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
                className="max-h-[420px]"
              />
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#e6dfd5] max-h-[380px]">
              <img
                loading="lazy"
                decoding="async"
                src={assetPath(project.image)}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#faf8f5] border border-[#e6dfd5] mb-6 font-body">
          <div>
            <div className="text-[11px] text-[#6b5f54] uppercase font-bold tracking-wider">Maître d’ouvrage</div>
            <div className="text-sm font-bold text-[#512a03] mt-0.5 line-clamp-1">{project.client}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#6b5f54] uppercase font-bold tracking-wider">Superficie traitée</div>
            <div className="text-sm font-bold text-[#512a03] mt-0.5">{project.surface}</div>
          </div>
          <div className="col-span-2 md:col-span-1">
            <div className="text-[11px] text-[#6b5f54] uppercase font-bold tracking-wider">Localisation</div>
            <div className="text-sm font-bold text-[#512a03] mt-0.5">{project.location} ({project.country})</div>
          </div>
        </div>

        {/* Detailed description */}
        <div className="mb-6 font-body">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#512a03] mb-2 font-display">Contexte & Enjeux</h3>
          <p className="text-sm md:text-base text-[#4a3a2c] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technical specifications */}
        {project.technicalSpecs && project.technicalSpecs.length > 0 && (
          <div className="mb-6 font-body">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#512a03] mb-3 font-display">
              Spécifications techniques mises en œuvre
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {project.technicalSpecs.map((spec, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-[#4a3a2c]">
                  <CheckCircle2 className="w-4 h-4 text-[#da8500] shrink-0 mt-0.5" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Impact statement */}
        {project.impactHighlight && (
          <div className="p-4 rounded-2xl bg-[#da8500]/10 border border-[#da8500]/30 mb-6 font-body">
            <div className="text-xs font-bold uppercase tracking-wider text-[#da8500] mb-1">
              Bénéfice mesuré & Durabilité
            </div>
            <p className="text-sm font-semibold text-[#512a03]">
              “{project.impactHighlight}”
            </p>
          </div>
        )}

        {/* Modal Action CTA */}
        <div className="pt-4 border-t border-[#e6dfd5] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#6b5f54] font-body">
            Vous avez un projet similaire d’infrastructure ou d’aménagement ?
          </div>
          <button
            onClick={() => {
              onClose();
              onNavigateToContact(project.title);
            }}
            className="group btn-primary-ags w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#da8500] text-[#512a03] text-xs md:text-sm font-bold hover:bg-[#ea940e] active:scale-95 transition-all shadow-md whitespace-nowrap cursor-pointer font-body"
          >
            <span>Étudier un projet équivalent</span>
            <ArrowRight className="w-4 h-4 text-[#512a03] transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
