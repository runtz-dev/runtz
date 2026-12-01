"use client"

import * as React from "react"
import { gcpSetupDocumentation } from "@/lib/cloud"

export function CloudSetupGuideLink({ href: documentation = gcpSetupDocumentation, ...props }: React.ComponentProps<"a">) {
  const [href, setHref] = React.useState(documentation)

  React.useEffect(() => {
    // Hosted dev has its own docs deployment. Self-hosted installs use the public guide.
    const url = new URL(documentation)
    if (window.location.hostname === "runtz-dev.runtz.dev" && url.hostname === "runtz.dev") {
      url.hostname = window.location.hostname
    }
    setHref(url.href)
  }, [documentation])

  return <a {...props} href={href} />
}
