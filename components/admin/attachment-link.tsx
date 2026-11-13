import { DownloadIcon } from "lucide-react"
import type { Attachment } from "@/lib/schema"

const KIND_LABELS: Record<Attachment["kind"], string> = {
  pdf: "PDF",
  doc: "DOC",
  docx: "DOCX",
  dwg: "DWG",
  jpg: "JPG",
  png: "PNG",
}

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} Ko`
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} Mo`
}

/** Lien de téléchargement d'une pièce jointe privée (route réservée à l'administration). */
export function AttachmentLink({
  space,
  recordId,
  attachment,
  label,
}: {
  space: "messages" | "candidatures"
  recordId: string
  attachment: Attachment
  label?: string
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <a
        href={`/admin/fichiers/${space}/${recordId}/${attachment.id}`}
        download
        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 font-medium hover:bg-muted"
      >
        <DownloadIcon className="size-4" />
        {label ? `${label} : ` : ""}
        {attachment.originalName}
      </a>
      <span className="text-xs text-muted-foreground">
        {KIND_LABELS[attachment.kind]} · {formatSize(attachment.size)}
        {attachment.scanned ? "" : " · non analysé par un antivirus"}
      </span>
    </div>
  )
}
