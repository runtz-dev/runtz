"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type CloudSetupLayoutProps = {
  steps: readonly string[]
  currentStep: number
  children: React.ReactNode
  onStepChange: (step: number) => void
  disabled?: boolean
  allowFutureSteps?: boolean
  showSteps?: boolean
}

export function CloudSetupLayout({ steps, currentStep, children, onStepChange, disabled = false, allowFutureSteps = false, showSteps = true }: CloudSetupLayoutProps) {
  const content = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    content.current?.scrollTo({ top: 0 })
  }, [currentStep])

  const progress = `Step ${currentStep + 1} of ${steps.length}`

  return <div className={cn("grid min-h-0 min-w-0 flex-1 grid-rows-[minmax(0,1fr)]", showSteps && "grid-rows-[auto_minmax(0,1fr)] md:grid-cols-[210px_minmax(0,1fr)] md:grid-rows-1")}>
    {showSteps && <nav aria-label="Cloud setup steps" className="min-w-0 border-b bg-muted/15 px-6 py-3 md:overflow-y-auto md:border-r md:border-b-0 md:p-5">
      <p className="text-xs text-muted-foreground md:hidden"><span className="font-medium text-primary">{progress}</span><span className="mx-2" aria-hidden="true">·</span>{steps[currentStep]}</p>
      <ol className="hidden flex-col gap-1 md:flex">
        {steps.map((label, index) => <li key={label}>
          <button type="button" aria-current={currentStep === index ? "step" : undefined} disabled={disabled || (!allowFutureSteps && index > currentStep)} onClick={() => onStepChange(index)} className={cn("flex w-full items-center gap-2.5 rounded-lg px-3 py-3 text-left text-xs leading-5 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default", currentStep === index ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground enabled:hover:bg-muted")}>
            <span aria-hidden="true" className={cn("flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px]", index === currentStep ? "border-primary bg-primary text-primary-foreground" : index < currentStep && "border-primary/25 bg-primary/5 text-primary")}>{index < currentStep ? <CheckIcon className="size-3" /> : index + 1}</span>
            <span>{label}</span>
            {index < currentStep && <span className="sr-only">(completed)</span>}
          </button>
        </li>)}
      </ol>
    </nav>}
    <div ref={content} className="@container min-h-0 min-w-0 overflow-y-auto overscroll-contain">
      <div className={cn("flex min-w-0 flex-col gap-5 p-6 sm:p-8", showSteps && "md:min-h-[420px]")}>
        {showSteps && <p className="hidden text-xs font-medium text-primary md:block">{progress.toUpperCase()}</p>}
        {children}
      </div>
    </div>
  </div>
}
