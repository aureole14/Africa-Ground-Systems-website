import { Suspense } from "react"
import { AdminStudio } from "@/components/admin/admin-studio"
import { Container } from "@/components/container"
import { PageFallback } from "@/components/page-fallback"
import { requireAdmin } from "@/lib/guard"
import { privacyConfig } from "@/lib/privacy-config"
import { storageStatus } from "@/lib/private-files"
import { activeSessions, readAdminLog } from "@/lib/admin-store"
import { captchaEnabled } from "@/lib/captcha"
import { trustedProxyConfigured } from "@/lib/client-ip"
import { formatDate } from "@/lib/format"
import { storageQuotaBytes } from "@/lib/private-files"
import { totpSecret } from "@/lib/totp"
import { getApplications, getMessages, getSiteContent, purgeExpiredRecords, storageUsedBytes } from "@/lib/store"
import { ANTIVIRUS_ENABLED } from "@/lib/uploads"

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <AdminPage />
    </Suspense>
  )
}

async function AdminPage() {
  await requireAdmin()
  // Durées de conservation (si AGS les a fixées) appliquées à chaque ouverture.
  await purgeExpiredRecords()
  const [content, messages, applications] = await Promise.all([
    getSiteContent(),
    getMessages(),
    getApplications(),
  ])
  const storage = storageStatus()
  const [log, sessions, used] = await Promise.all([readAdminLog(), activeSessions(), storageUsedBytes()])
  const quota = storageQuotaBytes()
  const usedRatio = used / quota
  const pending = [
    !storage.productionReady ? storage.note : null,
    !ANTIVIRUS_ENABLED
      ? "Les pièces jointes ne sont pas analysées par un antivirus (CLAMAV_HOST non défini) : n'ouvrez que les fichiers attendus, avec des logiciels à jour."
      : null,
    process.env.NODE_ENV === "production" && !trustedProxyConfigured()
      ? "Adresse IP des visiteurs inconnue (TRUSTED_PROXY_HEADER non défini) : les limites de connexion et d'envoi ne peuvent s'appliquer qu'au total, pas par visiteur."
      : null,
    !captchaEnabled()
      ? "CAPTCHA discret non configuré (Turnstile) : les formulaires ne sont protégés que par un champ piège et des limites d'envoi."
      : null,
    !totpSecret() ? "Double authentification désactivée (ADMIN_TOTP_SECRET)." : null,
    usedRatio > 0.8
      ? `Pièces jointes : ${Math.round(usedRatio * 100)} % du quota utilisé (PRIVATE_STORAGE_MAX_MB).`
      : null,
    !privacyConfig.validatedByAGS
      ? "Candidatures : la durée de conservation et la mention d'information sur les données personnelles doivent être validées par AGS (lib/privacy-config.ts)."
      : null,
  ].filter((item): item is string => Boolean(item))

  return (
    <Container className="py-8 sm:py-10">
      <div className="mb-6 max-w-3xl">
        <h1 className="font-heading text-3xl">Publier le site</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Les changements sont écrits dans les fichiers du projet. Pour que votre
          collaboratrice les voie, commitez-les sur une branche, puis ouvrez une pull
          request. Le site public se met à jour après la fusion.
        </p>
      </div>
      {pending.length > 0 ? (
        <div
          role="note"
          className="mb-6 max-w-3xl rounded-xl border border-amber-500/40 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900"
        >
          <p className="font-semibold">À régler avant la mise en production</p>
          <ul className="mt-1 list-disc pl-5">
            {pending.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <AdminStudio content={content} messages={messages} applications={applications} />
      <section className="mt-10 max-w-3xl rounded-xl border border-border bg-card px-4 py-4 text-sm">
        <h2 className="font-sans text-base font-semibold">Sécurité de l’espace interne</h2>
        <p className="mt-1 text-muted-foreground">
          {sessions.length} session(s) ouverte(s) · pièces jointes : {(used / 1048576).toFixed(1)} Mo sur{" "}
          {Math.round(quota / 1048576)} Mo. « Partout » ferme toutes les sessions.
        </p>
        <h3 className="mt-4 font-medium">Dernières connexions</h3>
        {log.length === 0 ? (
          <p className="mt-1 text-muted-foreground">Aucune connexion enregistrée.</p>
        ) : (
          <ul className="mt-1 grid gap-1">
            {log.slice(0, 10).map((entry) => (
              <li key={entry.at + String(entry.ok)} className={entry.ok ? "" : "text-destructive"}>
                {formatDate(entry.at)} — {entry.ok ? "connexion réussie" : `échec (${entry.reason ?? "?"})`}
                {entry.ip ? ` — ${entry.ip}` : ""}
              </li>
            ))}
          </ul>
        )}
      </section>
    </Container>
  )
}
