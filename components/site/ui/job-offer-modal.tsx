'use client';

import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useIsClient } from '@/components/site/ui/use-is-client';
import { JobOffer } from '@/data/site/careers';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  X,
  MapPin,
  Clock,
  FileText,
  CheckCircle2,
  ArrowRight,
  Briefcase,
} from 'lucide-react';

interface JobOfferModalProps {
  offer: JobOffer | null;
  offerNumber?: string;
  onClose: () => void;
  onApply: (offer: JobOffer) => void;
}

export function JobOfferModal({
  offer,
  offerNumber,
  onClose,
  onApply,
}: JobOfferModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  const previousOverflowRef = useRef<string>('');

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Close on Escape key + lock background scroll when open
  useEffect(() => {
    if (!offer) return;

    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus to close button for keyboard accessibility
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflowRef.current;
    };
  }, [offer]);

  const handleApplyClick = () => {
    if (!offer) return;
    document.body.style.overflow = previousOverflowRef.current;
    onClose();
    window.requestAnimationFrame(() => {
      onApply(offer);
    });
  };

  const hasMissions = Boolean(offer?.missions && offer.missions.length > 0);
  const hasProfile = Boolean(offer?.profile && offer.profile.length > 0);
  const hasDescription = Boolean(offer?.description && offer.description.trim().length > 0);

  if (!isClient) return null;

  // Rendu hors de <main> (portail) pour rester au-dessus du header.
  return createPortal(
    <AnimatePresence>
      {offer && (
        <motion.div
          key="job-offer-modal-backdrop"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-job-offer-title"
        >
          <motion.div
            key="job-offer-modal-panel"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 18, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.985 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.28,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl sm:rounded-3xl bg-white border border-[#e6dfd5] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative px-6 sm:px-8 pt-6 pb-5 border-b border-[#e6dfd5] bg-[#faf8f5] shrink-0">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e6dfd5] text-[#512a03] hover:bg-[#512a03] hover:text-[#fff6e2] hover:border-[#512a03] transition-colors cursor-pointer shadow-xs"
                aria-label="Fermer les détails de l’offre"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Identification kicker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold uppercase tracking-wider text-[#da8500] pr-12 font-body">
                {offerNumber && (
                  <>
                    <span className="tabular-nums">Offre {offerNumber}</span>
                    <span aria-hidden="true" className="text-[#512a03]/30">
                      ·
                    </span>
                  </>
                )}
                {offer.department && <span>{offer.department}</span>}
              </div>

              {/* Job Title (Zocker display without simulated bold weight) */}
              <h2
                id="modal-job-offer-title"
                className="text-2xl sm:text-3xl font-display text-[#512a03] tracking-tight leading-[1.15] mt-2 pr-10"
              >
                {offer.title}
              </h2>

              {/* Secondary metadata strip (only displaying real available fields) */}
              {(offer.contractType || offer.experienceLevel || offer.location) && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-4 text-xs sm:text-sm text-[#4a3a2c] font-body">
                  {offer.contractType && (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#512a03]">
                      <FileText className="w-3.5 h-3.5 text-[#da8500] shrink-0" />
                      <span>{offer.contractType}</span>
                    </span>
                  )}

                  {offer.contractType && offer.experienceLevel && (
                    <span aria-hidden="true" className="text-[#da8500]">
                      ·
                    </span>
                  )}

                  {offer.experienceLevel && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#da8500] shrink-0" />
                      <span>{offer.experienceLevel}</span>
                    </span>
                  )}

                  {(offer.contractType || offer.experienceLevel) && offer.location && (
                    <span aria-hidden="true" className="text-[#da8500]">
                      ·
                    </span>
                  )}

                  {offer.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#da8500] shrink-0" />
                      <span>{offer.location}</span>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Scrollable Body Content */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-7 font-body">
              {hasDescription && (
                <section className="space-y-2.5">
                  <h3 className="text-sm uppercase tracking-wider text-[#512a03] font-display">
                    Présentation du poste
                  </h3>
                  <p className="text-sm sm:text-base text-[#4a3a2c] leading-relaxed">
                    {offer.description}
                  </p>
                </section>
              )}

              {hasMissions && (
                <section className="space-y-3 pt-5 border-t border-[#e6dfd5]/80">
                  <h3 className="text-sm uppercase tracking-wider text-[#512a03] font-display">
                    Missions principales
                  </h3>
                  <ul className="space-y-2.5">
                    {offer.missions.map((mission, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-[#4a3a2c] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#da8500] shrink-0 mt-1" />
                        <span>{mission}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {hasProfile && (
                <section className="space-y-3 pt-5 border-t border-[#e6dfd5]/80">
                  <h3 className="text-sm uppercase tracking-wider text-[#512a03] font-display">
                    Profil recherché & Qualifications
                  </h3>
                  <ul className="space-y-2.5">
                    {offer.profile.map((criterion, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-[#4a3a2c] leading-relaxed"
                      >
                        <Briefcase className="w-4 h-4 text-[#512a03]/70 shrink-0 mt-1" />
                        <span>{criterion}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Sticky Modal Footer Action Bar */}
            <div className="px-6 sm:px-8 py-4 sm:py-5 border-t border-[#e6dfd5] bg-[#faf8f5] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary-ags px-5 py-2.5 rounded-full border border-[#e6dfd5] bg-white text-[#512a03] hover:border-[#512a03]/40 text-xs font-semibold transition-colors cursor-pointer text-center"
              >
                Fermer
              </button>

              <button
                type="button"
                onClick={handleApplyClick}
                className="group btn-brown-ags px-7 py-2.5 rounded-full text-[#512a03] hover:text-[#fff6e2] text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <span className="relative z-10">Postuler à cette offre</span>
                <ArrowRight className="relative z-10 w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
