/**
 * Confidentialité des candidatures.
 *
 * TODO(AGS) — À VALIDER AVANT LA MISE EN PRODUCTION.
 * Aucune valeur n'a été inventée : la durée de conservation et la mention
 * d'information doivent être fournies et validées par AGS (et, le cas échéant,
 * son conseil juridique). Tant que `validatedByAGS` vaut false, l'espace
 * d'administration affiche un avertissement.
 */
export const privacyConfig = {
  /** Durée de conservation des candidatures (ex. texte à fournir par AGS). */
  applicationRetention: null as string | null,

  /**
   * Suppression automatique (en jours) des candidatures et des messages, avec
   * leurs pièces jointes. null = aucune suppression automatique.
   * TODO(AGS) : à renseigner selon la durée de conservation validée.
   */
  applicationRetentionDays: null as number | null,
  messageRetentionDays: null as number | null,

  /** Mention d'information affichée sous la case de consentement. */
  applicationNotice: null as string | null,

  /**
   * Libellé de la case de consentement (obligatoire).
   * PROVISOIRE : formulation neutre en attendant le texte validé par AGS.
   */
  consentLabel:
    "J’accepte que les informations et documents transmis soient utilisés par AGS pour l’étude de ma candidature.",

  /** Passer à true une fois les éléments ci-dessus validés par AGS. */
  validatedByAGS: false,
}

/** Version du texte de consentement enregistrée avec chaque candidature. */
export const CONSENT_VERSION = "provisoire-2026-11"
