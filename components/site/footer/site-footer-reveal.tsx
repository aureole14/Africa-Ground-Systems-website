'use client';

import React, { Suspense, use, useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { io } from 'next/cache';
import { BrandLogo } from '@/components/brand-logo';
import { BrandFrieze } from '@/components/site/brand/brand-frieze';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '@/components/site/footer/social-icons';
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

interface FooterProps {
  controlledProgress?: number;
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function subscribeResize(onChange: () => void) {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
}

function getIsMobile() {
  return window.innerWidth < 768;
}

function getWindowHeight() {
  return window.innerHeight;
}

/**
 * Normalizes a sub-range [start, end] from a global 0..1 progress value
 */
function getSubProgress(p: number, start: number, end: number): number {
  if (p <= start) return 0;
  if (p >= end) return 1;
  return (p - start) / (end - start);
}

export function SiteFooterReveal({ controlledProgress }: FooterProps) {
  const spacerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [measuredHeight, setMeasuredHeight] = useState<number>(520);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  // Viewport and reduced-motion listeners (mêmes valeurs initiales côté serveur
  // que dans la version d'origine : false / false / 800).
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const isMobile = useSyncExternalStore(subscribeResize, getIsMobile, () => false);
  const windowHeight = useSyncExternalStore(subscribeResize, getWindowHeight, () => 800);

  // Measure content height with ResizeObserver
  useEffect(() => {
    if (!contentRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const height = entry.target.getBoundingClientRect().height;
        if (height > 0) {
          setMeasuredHeight(Math.round(height));
        }
      }
    });

    observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, []);

  // Compute scroll progress directly and reversibly tied to scroll position
  const handleScroll = useCallback(() => {
    if (controlledProgress !== undefined) {
      setScrollProgress(controlledProgress);
      return;
    }

    if (!spacerRef.current || reducedMotion) {
      return;
    }

    const rect = spacerRef.current.getBoundingClientRect();
    const vh = window.innerHeight;

    // Track starts when its top enters the viewport from bottom
    const scrolledIn = vh - rect.top;

    if (scrolledIn <= 0) {
      setScrollProgress(0);
      return;
    }

    // Scroll progress scales through measuredHeight (the exact height of the footer)
    // When scrolledIn reaches measuredHeight, progress is exactly 1.0 (end of page).
    const rawProgress = scrolledIn / Math.max(200, measuredHeight);
    const clamped = Math.min(1, Math.max(0, rawProgress));
    setScrollProgress(clamped);
  }, [controlledProgress, measuredHeight, reducedMotion]);

  // Attach RAF-throttled scroll and resize listeners
  useEffect(() => {
    if (controlledProgress !== undefined || reducedMotion) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // Initial check (à l'image suivante, hors du rendu)
    const initialFrame = window.requestAnimationFrame(handleScroll);

    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [handleScroll, controlledProgress, reducedMotion]);

  // Active progress value
  const progress = reducedMotion
    ? 1
    : controlledProgress !== undefined
    ? controlledProgress
    : scrollProgress;

  // Staggered layers as specified by user:
  // 1. Fond et surface (0.0 -> 0.3)
  const p1 = reducedMotion ? 1 : getSubProgress(progress, 0.0, 0.3);
  // 2. Grande typographie / signature & Logo (0.18 -> 0.48)
  const p2 = reducedMotion ? 1 : getSubProgress(progress, 0.18, 0.48);
  // 3. Navigation & Pôles d'excellence (0.38 -> 0.68)
  const p3 = reducedMotion ? 1 : getSubProgress(progress, 0.38, 0.68);
  // 4. Coordonnées & Bureaux (0.55 -> 0.85)
  const p4 = reducedMotion ? 1 : getSubProgress(progress, 0.55, 0.85);
  // 5. Mentions légales & barre copyright (0.75 -> 1.0)
  const p5 = reducedMotion ? 1 : getSubProgress(progress, 0.75, 1.0);

  // Desktop fixed curtain reveal vs mobile flow:
  // On desktop / tablets where footer fits viewport: fixed dock pinned to bottom: 0 behind main content.
  // On small mobile where footer might be taller than viewport: comfortable standard flow so user can scroll to very bottom.
  const isFixedReveal = !reducedMotion && (!isMobile || windowHeight >= measuredHeight);
  const isInteractive = reducedMotion || progress >= 0.75;
  const isDockVisible = reducedMotion || progress > 0.002;

  return (
    <>
      {/* 
        SPACER IN DOCUMENT FLOW:
        Reserves the EXACT height of the footer at the very end of the page.
        Background is dark brown #371b02 so there is NEVER any white layer underneath.
      */}
      <div
        ref={spacerRef}
        className="footer-spacer relative w-full bg-[#371b02]"
        style={{
          height: isFixedReveal ? `${measuredHeight}px` : 'auto',
          display: isFixedReveal ? 'block' : 'none',
        }}
        aria-hidden={isFixedReveal}
      />

      {/* 
        FOOTER DOCK:
        - When isFixedReveal: fixed bottom-0 left-0 w-full z-10 underneath main content.
        - When mobile/reducedMotion: normal relative flow at the end of the site.
      */}
      <div
        className={
          isFixedReveal
            ? 'footer-fixed-dock fixed bottom-0 left-0 w-full z-10 overflow-hidden bg-[#371b02]'
            : 'relative w-full bg-[#371b02] z-10'
        }
        style={{
          height: isFixedReveal ? `${measuredHeight}px` : 'auto',
          visibility: isFixedReveal ? (isDockVisible ? 'visible' : 'hidden') : 'visible',
          pointerEvents: isInteractive ? 'auto' : 'none',
        }}
      >
        {/* Liseret architectural doré au sommet de l'expansion */}
        <div
          className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#da8500] to-transparent shadow-[0_0_12px_#da8500]"
          style={{ opacity: reducedMotion ? 1 : Math.min(1, progress * 2.5) }}
        />

        {/* Real Footer Content */}
        <footer
          ref={contentRef}
          className="bg-[#371b02] text-[#fff6e2] pt-12 md:pt-14 pb-8 border-t border-[#512a03] shadow-[0_-12px_30px_rgba(0,0,0,0.35)]"
        >
          {/* Layer 1: Official Geometric Frieze & Golden motif (0.0 -> 0.3) */}
          <div
            className="footer-stagger-item mb-8 md:mb-10 px-4"
            style={{
              opacity: reducedMotion ? 0.9 : 0.15 + 0.75 * p1,
              transform: reducedMotion ? 'none' : `translateY(${(1 - p1) * 12}px)`,
            }}
          >
            <BrandFrieze color="#fff6e2" accentColor="#da8500" repeat={14} className="opacity-90" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 pb-12 border-b border-[#fff6e2]/15">
              {/* Layer 2: Col 1 — Identity, Official Signature & Social Links (0.18 -> 0.48) */}
              <div
                className="footer-stagger-item space-y-4"
                style={{
                  opacity: p2,
                  transform: reducedMotion ? 'none' : `translateY(${(1 - p2) * 18}px)`,
                }}
              >
                <BrandLogo compact variant="light" className="mb-2" />
                <p className="text-xs text-[#f0e3d2]/85 leading-relaxed font-body">
                  Partenaire technique d’infrastructures sportives, de paysage et d’environnement en Afrique.
                </p>
                <div className="pt-2">
                  <span className="inline-block text-[11px] font-bold tracking-wider uppercase text-[#da8500]">
                    Signature officielle
                  </span>
                  <p className="text-sm font-display font-semibold italic text-[#fff6e2] mt-0.5">
                    “Ensemble pour une culture locale Forte”
                  </p>
                </div>
                <div className="pt-1 flex items-center gap-3">
                  <a
                    href="#linkedin"
                    className="w-8 h-8 rounded border border-[#fff6e2]/25 flex items-center justify-center text-[#fff6e2] hover:border-[#da8500] hover:text-[#da8500] transition-colors"
                    aria-label="LinkedIn AGS"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="#instagram"
                    className="w-8 h-8 rounded border border-[#fff6e2]/25 flex items-center justify-center text-[#fff6e2] hover:border-[#da8500] hover:text-[#da8500] transition-colors"
                    aria-label="Instagram AGS"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="#facebook"
                    className="w-8 h-8 rounded border border-[#fff6e2]/25 flex items-center justify-center text-[#fff6e2] hover:border-[#da8500] hover:text-[#da8500] transition-colors"
                    aria-label="Facebook AGS"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Layer 3: Col 2 — Navigation Links (0.38 -> 0.68) */}
              <div
                className="footer-stagger-item"
                style={{
                  opacity: p3,
                  transform: reducedMotion ? 'none' : `translateY(${(1 - p3) * 18}px)`,
                }}
              >
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#da8500] mb-4 font-display">
                  Navigation
                </h4>
                <ul className="space-y-2.5 text-xs md:text-sm text-[#f0e3d2]">
                  <li>
                    <Link
                      href="/"
                      className="hover:text-[#da8500] transition-colors"
                    >
                      Accueil
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/a-propos"
                      className="hover:text-[#da8500] transition-colors"
                    >
                      À propos d’AGS
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/expertises"
                      className="hover:text-[#da8500] transition-colors"
                    >
                      Nos expertises (Sport, Environnement & Matériels)
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/realisations"
                      className="hover:text-[#da8500] transition-colors"
                    >
                      Réalisations & Avant/Après
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/engagements"
                      className="hover:text-[#da8500] transition-colors"
                    >
                      Nos engagements RSE & Qualité
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/carrieres"
                      className="text-[#da8500] font-semibold hover:underline flex items-center gap-1"
                    >
                      <span>Carrières & Candidature spontanée</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="hover:text-[#da8500] transition-colors"
                    >
                      Contact commercial & Devis
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Layer 3: Col 3 — Pôles d’Excellence (0.38 -> 0.68) */}
              <div
                className="footer-stagger-item"
                style={{
                  opacity: p3,
                  transform: reducedMotion ? 'none' : `translateY(${(1 - p3) * 18}px)`,
                }}
              >
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#da8500] mb-4 font-display">
                  Pôles d’Excellence
                </h4>
                <ul className="space-y-2 text-xs text-[#f0e3d2]/90">
                  <li className="font-semibold text-[#fff6e2]">Pôle Sport :</li>
                  <li className="pl-2 border-l border-[#da8500]/40">Terrains de football & Pistes World Athletics</li>
                  <li className="pl-2 border-l border-[#da8500]/40">Pelouses hybrides, naturelles & FiberSoil</li>
                  <li className="pl-2 border-l border-[#da8500]/40">Complexes golfiques & carrières équestres</li>
                  <li className="font-semibold text-[#fff6e2] pt-2">Pôle Paysage & Nature :</li>
                  <li className="pl-2 border-l border-[#da8500]/40">Pépinière & génie végétal africain</li>
                  <li className="pl-2 border-l border-[#da8500]/40">Restauration des sols & anti-érosion</li>
                  <li className="pl-2 border-l border-[#da8500]/40">Parcs d’exception & travaux hydrauliques</li>
                  <li className="font-semibold text-[#fff6e2] pt-2">Pôle Matériels & équipements</li>
                </ul>
              </div>

              {/* Layer 4: Col 4 — Bureaux & Contact Direct (0.55 -> 0.85) */}
              <div
                className="footer-stagger-item"
                style={{
                  opacity: p4,
                  transform: reducedMotion ? 'none' : `translateY(${(1 - p4) * 18}px)`,
                }}
              >
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#da8500] mb-4 font-display">
                  Bureaux & Contact
                </h4>
                <div className="space-y-3 text-xs text-[#f0e3d2]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#da8500] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#fff6e2] block">Côte d’Ivoire</strong>
                      <span>Cocody Riviera, Abidjan</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#da8500] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#fff6e2] block">Sénégal</strong>
                      <span>Les Almadies, Dakar</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#fff6e2]/15 space-y-2">
                    <a
                      href="tel:+2250123456789"
                      className="flex items-center gap-2 text-[#fff6e2] hover:text-[#da8500] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#da8500]" />
                      <span>CI : +225 01 23 45 67 89</span>
                    </a>
                    <a
                      href="tel:+221771234567"
                      className="flex items-center gap-2 text-[#fff6e2] hover:text-[#da8500] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#da8500]" />
                      <span>SN : +221 77 123 45 67</span>
                    </a>
                    <a
                      href="mailto:contact@ags-africa.com"
                      className="flex items-center gap-2 text-[#fff6e2] hover:text-[#da8500] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#da8500]" />
                      <span>contact@ags-africa.com</span>
                    </a>
                    <a
                      href="https://wa.me/2250123456789"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-[#fff6e2] hover:text-[#da8500] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#da8500]" />
                      <span>WhatsApp Commercial (+225)</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Layer 5: Bottom Legal & Copyright Bar (0.75 -> 1.0) */}
            <div
              className="footer-stagger-item pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#f0e3d2]/70"
              style={{
                opacity: p5,
                transform: reducedMotion ? 'none' : `translateY(${(1 - p5) * 14}px)`,
              }}
            >
              <div>
                © <Suspense fallback={null}><FooterYear /></Suspense> Africa Ground Systems (AGS). Tous droits réservés.
              </div>
              <div className="flex items-center gap-4 text-[#f0e3d2]/80">
                <span>Concevoir. Aménager. Faire durer.</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#da8500]" />
                  Normes FIFA & World Athletics
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

/** Année courante, calculée à la requête (Cache Components : pas dans le rendu statique). */
function FooterYear() {
  use(io());
  return <>{new Date().getFullYear()}</>;
}
