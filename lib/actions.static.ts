// Remplaçant de `@/lib/actions` pour la vitrine statique (GitHub Pages).
// Activé par l'alias de next.config.ts quand STATIC_EXPORT=true : aucun serveur,
// donc aucun envoi. Pas de "use server" : ce module s'exécute dans le navigateur.
import type { ActionState } from "@/lib/action-state"

/** Adresse proposée aux visiteurs de la version de démonstration. */
export const DEMO_CONTACT_EMAIL = "info@africagroundsystems.com"

const DEMO_MESSAGE = `Version de démonstration : l'envoi en ligne est désactivé. Écrivez-nous à ${DEMO_CONTACT_EMAIL}.`

// Délai simulé : l'état « envoi en cours » du formulaire reste visible.
const SIMULATED_DELAY_MS = 600

async function demoResponse(): Promise<ActionState> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS))
  return { status: "error", message: DEMO_MESSAGE }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- signature identique à lib/actions.ts
export async function submitContact(_previous: ActionState, _formData: FormData): Promise<ActionState> {
  return demoResponse()
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- signature identique à lib/actions.ts
export async function submitApplication(_previous: ActionState, _formData: FormData): Promise<ActionState> {
  return demoResponse()
}
