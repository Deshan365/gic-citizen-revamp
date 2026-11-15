import type { Metadata } from "next"

import "../globals.css"
import { fontClasses } from "@/lib/fonts"

export const metadata: Metadata = {
  title: "Choose a language | Government Information Center",
  robots: { index: false, follow: false },
}

export default function GateLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontClasses}>
      <body>{children}</body>
    </html>
  )
}
