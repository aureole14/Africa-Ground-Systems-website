import { extensionKind, MB, type AttachmentKind } from '@/lib/upload-limits';

/**
 * Contrôle immédiat dans le navigateur (confort de saisie uniquement).
 * Le serveur refait toutes les vérifications, signature binaire comprise.
 */
export function checkFileBeforeUpload(
  file: File,
  options: { label: string; accepted: AttachmentKind[]; maxBytes: number }
): string | null {
  const formats = options.accepted.map((kind) => kind.toUpperCase()).join(', ');
  const kind = extensionKind(file.name);
  if (!kind || !options.accepted.includes(kind)) {
    return `${options.label} : format non accepté. Formats acceptés : ${formats}.`;
  }
  if (file.size === 0) return `${options.label} est vide.`;
  if (file.size > options.maxBytes) {
    return `${options.label} dépasse la taille maximale de ${Math.round(options.maxBytes / MB)} Mo.`;
  }
  return null;
}
