"use client"

import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, ExternalLinkIcon, TerminalIcon } from "lucide-react"
import { CloudProviderIcon } from "@/components/runtz/cloud-icons"
import { CloudAccessGuide } from "@/components/runtz/cloud-access-guide"
import { CloudCommand } from "@/components/runtz/cloud-command"
import { CloudSetupLayout } from "@/components/runtz/cloud-setup-layout"
import { CloudSetupGuideLink } from "@/components/runtz/cloud-setup-guide-link"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cloudProviderNames, type CloudProvider } from "@/lib/cloud"

const steps = ["Prepare access", "Run Runtz CLI"]
const accessTitles: Record<CloudProvider, string> = {
  gcp: "Generate a service account with the required read permissions",
  aws: "Create an IAM user with read-only permissions and generate access keys",
  azure: "Create a service principal with Reader permissions",
}
const requirements: Record<CloudProvider, string[]> = {
  gcp: ["Project ID", "Service account JSON file path"],
  aws: ["12-digit AWS account ID", "Access key ID and secret access key", "Regions to scan"],
  azure: ["Subscription ID", "Tenant ID and application (client) ID", "Client secret value"],
}
const installCommands = [
  { id: "linux", name: "Linux", command: "curl -fsSL https://runtz.dev/install.sh | bash" },
  { id: "macos", name: "macOS", command: "curl -fsSL https://runtz.dev/install.sh | bash" },
  { id: "windows", name: "Windows", command: "irm https://runtz.dev/install.ps1 | iex" },
]

export function CloudCLIDialog({ provider, onBack, onClose }: { provider: CloudProvider; onBack: () => void; onClose: () => void }) {
  const [step, setStep] = React.useState(0)
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => { heading.current?.focus() }, [step])

  return <Dialog open onOpenChange={open => { if (!open) onClose() }}><DialogContent className="flex max-h-[90dvh] min-w-0 flex-col gap-0 overflow-hidden p-0 sm:max-w-[min(72rem,calc(100%-2rem))]">
    <DialogHeader className="shrink-0 border-b px-6 py-5 pr-12 sm:px-8"><div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground"><CloudProviderIcon provider={provider} className="size-5" />{cloudProviderNames[provider]}<span className="text-border">/</span><TerminalIcon className="size-3.5" />RUNTZ CLI</div><DialogTitle className="text-xl">Your cloud. Your terminal.</DialogTitle><DialogDescription>Start read-only checks on Runtz Security from your terminal.</DialogDescription></DialogHeader>
    <CloudSetupLayout steps={steps} currentStep={step} onStepChange={setStep} allowFutureSteps>
        <h3 ref={heading} tabIndex={-1} className="text-lg font-medium outline-none">{step === 0 ? accessTitles[provider] : steps[step]}</h3>
        {step === 0 && <>
          <p className="text-sm leading-6 text-muted-foreground">Follow either method below, then use the credentials in Runtz CLI.</p>
          <CloudAccessGuide provider={provider} scope="" layout="cards" />
        </>}
        {step === 1 && <>
          <p className="text-sm leading-6 text-muted-foreground">The CLI guides you through configuration.</p>
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-medium">Requirements</h4>
            <ul className="flex list-disc flex-col gap-2 pl-4 text-sm text-muted-foreground">
              <li>
                <details className="group">
                  <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                    <span>Runtz CLI</span><span className="inline-flex items-center gap-1 text-primary">Install CLI<ChevronDownIcon className="size-3.5 transition-transform group-open:rotate-180" /></span>
                  </summary>
                  <Tabs defaultValue="linux" className="mt-3 min-w-0 gap-3">
                    <TabsList aria-label="CLI installation operating system">
                      {installCommands.map(os => <TabsTrigger key={os.id} value={os.id}>{os.name}</TabsTrigger>)}
                    </TabsList>
                    {installCommands.map(os => <TabsContent key={os.id} value={os.id}><CloudCommand label={os.id === "windows" ? "Install in PowerShell" : `Install on ${os.name}`} value={os.command} /></TabsContent>)}
                  </Tabs>
                </details>
              </li>
              {requirements[provider].map(requirement => <li key={requirement}>{requirement}</li>)}
            </ul>
          </div>
          <CloudCommand label="Configure and scan" value={`runtz ${provider} config\nruntz ${provider}`} />
        </>}
        <CloudSetupGuideLink href={`https://runtz.dev/docs/scans/${provider === "gcp" ? "google-cloud" : provider}#scan-with-runtz-cli`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">Full setup guide and permissions<ExternalLinkIcon className="size-3.5" /></CloudSetupGuideLink>
    </CloudSetupLayout>
    <div className="flex shrink-0 justify-between gap-3 border-t px-6 py-4 sm:px-8"><Button variant="ghost" onClick={() => step === 0 ? onBack() : setStep(step - 1)}><ArrowLeftIcon data-icon="inline-start" />Back</Button>{step < steps.length - 1 ? <Button onClick={() => setStep(step + 1)}>Continue<ArrowRightIcon data-icon="inline-end" /></Button> : <Button variant="ghost" onClick={onClose}>Close</Button>}</div>
  </DialogContent></Dialog>
}
