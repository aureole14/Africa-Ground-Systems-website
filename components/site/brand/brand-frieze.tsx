'use client';

/**
 * Frise graphique AGS — élément décoratif et identitaire (sans valeur chronologique).
 *
 * Source : design/brand/Frise AGS.pdf (Adobe Illustrator, vectoriel).
 * Les fichiers public/brand/frise-ags*.svg contiennent UN module répétable extrait
 * des tracés d'origine (période mesurée : 83,72 pt pour 19,53 pt de haut), sans
 * aucun redessin. Le module est répété horizontalement à hauteur fixe : le dessin
 * n'est jamais étiré ni déformé, et les extrémités s'estompent en fondu pour ne
 * jamais montrer un motif coupé net.
 *
 * Couleurs : charte AGS (brun #512A03, ocre #DA8500). Sur fond sombre, le brun
 * devient crème #FFF6E2 (version claire), l'ocre est conservé.
 */

import React, { useEffect, useRef } from 'react';

/** Largeur d'un module rapportée à sa hauteur (83,7209 / 19,5253). */
const MODULE_RATIO = 4.2878;

const LIGHT_COLORS = ['#fff6e2', '#ffffff', '#fff', 'white'];

function variantFor(color: string) {
  return LIGHT_COLORS.includes(color.toLowerCase()) ? 'claire' : 'charte';
}

/** Met l'animation en pause quand la frise n'est pas visible à l'écran. */
function usePauseOffscreen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.dataset.visible = entry.isIntersecting ? 'true' : 'false';
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/**
 * Bande horizontale pleine largeur, avec défilement très lent et continu.
 * `color` choisit la version (brun sur fond clair, crème sur fond sombre).
 * `repeat` est conservé pour compatibilité : la bande remplit toujours sa largeur.
 */
export function BrandFrieze({
  className = '',
  color = '#512a03',
}: {
  className?: string;
  color?: string;
  accentColor?: string;
  repeat?: number;
}) {
  const ref = usePauseOffscreen<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`ags-frise ags-frise-bande ${className}`}
      data-variant={variantFor(color)}
      aria-hidden="true"
    >
      <div className="ags-frise-piste" />
    </div>
  );
}

/**
 * Liseré compact (cartes) : extrait de la vraie frise.
 * `repeat` correspond à l'ancien nombre de motifs : 2 = un module complet.
 * Au survol de la carte (classe `group`), la frise glisse d'un demi-module.
 */
export function BrandCardLiseret({
  color = '#512a03',
  repeat = 3,
  className = '',
}: {
  color?: string;
  accentColor?: string;
  repeat?: number;
  className?: string;
}) {
  return (
    <div
      className={`ags-frise ags-frise-liseret shrink-0 opacity-75 ${className}`}
      data-variant={variantFor(color)}
      style={{ '--frise-modules': repeat / 2 } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className="ags-frise-piste" />
    </div>
  );
}

/**
 * Module isolé de la frise, à la hauteur demandée (la largeur suit les
 * proportions du dessin ; `width` est ignoré pour ne jamais déformer).
 */
export function BrandMotifUnit({
  color = '#512a03',
  height = 24,
}: {
  color?: string;
  accentColor?: string;
  width?: number;
  height?: number;
}) {
  return (
    <div
      className="ags-frise ags-frise-module shrink-0"
      data-variant={variantFor(color)}
      style={{ height, width: Math.round(height * MODULE_RATIO) }}
      aria-hidden="true"
    >
      <div className="ags-frise-piste" />
    </div>
  );
}

/**
 * Filigrane de fond : la vraie frise en une seule teinte, en très faible opacité.
 */
export function BrandPatternWatermark({
  className = '',
  color = '#da8500',
  opacity = 0.05,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <div className="ags-frise-filigrane" style={{ backgroundColor: color }} />
    </div>
  );
}
