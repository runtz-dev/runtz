"use client"

import * as React from "react"
import { CheckIcon, CopyIcon, TerminalIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CloudCommand({ value, label = "Setup commands" }: { value: string; label?: string }) {
  const [feedback, setFeedback] = React.useState<{ value: string; copied: boolean } | null>(null)
  const copied = feedback?.value === value && feedback.copied
  const failed = feedback?.value === value && !feedback.copied

  React.useEffect(() => {
    if (!feedback?.copied) return
    const timer = setTimeout(() => setFeedback(null), 2500)
    return () => clearTimeout(timer)
  }, [feedback])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setFeedback({ value, copied: true })
    } catch { setFeedback({ value, copied: false }) }
  }

  return <div className="min-w-0 overflow-hidden rounded-lg border bg-background">
    <div className="flex min-w-0 items-center gap-3 border-b bg-muted/20 px-3 py-2">
      <p className="flex min-w-0 flex-1 items-center gap-2 text-xs font-medium"><TerminalIcon className="size-3.5 shrink-0 text-muted-foreground" /><span>{label}</span></p>
      <Button type="button" variant="outline" size="sm" onClick={() => void copy()} aria-label={`Copy ${label.toLowerCase()}`}>{copied ? <CheckIcon data-icon="inline-start" /> : <CopyIcon data-icon="inline-start" />}{copied ? "Copied" : "Copy"}</Button>
    </div>
    <pre tabIndex={0} aria-label={label} className="max-h-72 min-w-0 overflow-auto p-4 font-mono text-xs leading-6 whitespace-pre-wrap [overflow-wrap:anywhere] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"><code>{value}</code></pre>
    <p role="status" className={failed ? "border-t px-4 py-2 text-xs text-destructive" : "sr-only"}>{failed ? "Copy failed. Select and copy the commands manually." : copied ? "Commands copied to clipboard." : ""}</p>
  </div>
}
