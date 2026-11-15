import { Assistant } from "@/components/gic/assistant"

/**
 * The landing and the chat are one surface. This layout stays mounted when
 * the route moves between them, so the question box is the same element on
 * both and can travel from the landing to the dock.
 */
export default function AssistantLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Assistant />
      {children}
    </>
  )
}
