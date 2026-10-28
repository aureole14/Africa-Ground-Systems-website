export function Paragraphs({
  text,
  className = "text-base leading-7 text-muted-foreground",
}: {
  text: string
  className?: string
}) {
  const parts = text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)

  return (
    <div className="grid gap-4">
      {parts.map((part, index) => (
        <p key={index} className={className}>
          {part}
        </p>
      ))}
    </div>
  )
}
