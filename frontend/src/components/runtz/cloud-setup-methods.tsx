import type { ReactNode } from "react"
import { MonitorIcon, TerminalIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function CloudSetupMethods({ consoleName, cliName, consoleContent, cliContent }: { consoleName: string; cliName: string; consoleContent: ReactNode; cliContent: ReactNode }) {
  return <div className="grid min-w-0 items-start gap-4 @2xl:grid-cols-2">
    <Card size="sm" className="min-w-0 self-stretch">
      <CardHeader><CardTitle className="flex items-center gap-2"><MonitorIcon className="size-4 shrink-0 text-muted-foreground" />Via {consoleName}</CardTitle></CardHeader>
      <CardContent className="flex min-w-0 flex-col gap-4">{consoleContent}</CardContent>
    </Card>
    <Card size="sm" className="min-w-0 self-stretch">
      <CardHeader><CardTitle className="flex items-center gap-2"><TerminalIcon className="size-4 shrink-0 text-muted-foreground" />Via {cliName}</CardTitle></CardHeader>
      <CardContent className="flex min-w-0 flex-col gap-4">{cliContent}</CardContent>
    </Card>
  </div>
}
