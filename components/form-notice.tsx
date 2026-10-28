import type { ActionState } from "@/lib/action-state"

export function FormNotice({ state }: { state: ActionState }) {
  if (!state) return null

  if (state.status === "error") {
    return (
      <p
        role="alert"
        className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
      >
        {state.message}
      </p>
    )
  }

  return (
    <p
      role="status"
      className="rounded-lg border border-primary/15 bg-primary/5 px-3 py-2 text-sm text-primary"
    >
      {state.message}
    </p>
  )
}
