"use client"

/**
 * A department's documents, newest first, by type, narrowed to one unit.
 * The unit lives in the address (?unit=), so a unit can be linked to.
 */

import * as React from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { ChevronDownIcon } from "lucide-react"

import { DOC_TYPES, docsOf, getDepartment } from "@/lib/catalog"
import { cn } from "@/lib/utils"
import { useLang, useT } from "@/components/gic/lang-context"
import { DocRow, FOCUS, RowList } from "@/components/browse/parts"

export function DepartmentDocs({ id }: { id: string }) {
  const b = useT().browse
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const department = getDepartment(id)!
  const all = docsOf(id).sort((a, z) =>
    (z.updated ?? z.published).localeCompare(a.updated ?? a.published)
  )
  const unit = department.units.some((u) => u.id === params.get("unit"))
    ? params.get("unit")!
    : ""
  const docs = unit ? all.filter((d) => d.unit === unit) : all
  const groups = DOC_TYPES.map((type) => ({
    type,
    docs: docs.filter((d) => d.type === type),
  })).filter((g) => g.docs.length)

  return (
    <div className="flex flex-col gap-8">
      {department.units.length > 1 ? (
        <div className="relative max-w-sm">
          <label htmlFor="unit-select" className="sr-only">
            {b.dept.unitLabel}
          </label>
          <select
            id="unit-select"
            value={unit}
            onChange={(e) =>
              router.replace(
                e.target.value
                  ? `${pathname}?unit=${e.target.value}`
                  : pathname,
                { scroll: false }
              )
            }
            className={cn(
              "h-11 w-full appearance-none truncate rounded-full border bg-card ps-4 pe-10 text-sm",
              unit && "border-foreground/40",
              FOCUS
            )}
          >
            <option value="">
              {b.dept.allUnits} ({all.length})
            </option>
            {department.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({all.filter((d) => d.unit === u.id).length})
              </option>
            ))}
          </select>
          <ChevronDownIcon
            className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
      ) : null}
      {groups.map((group) => (
        <div key={group.type} className="flex flex-col gap-3">
          <h3 className="flex items-baseline gap-2 text-base font-medium">
            {b.typesPlural[group.type]}
            <span className="text-sm font-normal text-muted-foreground tabular-nums">
              {group.docs.length}
            </span>
          </h3>
          <Group docs={group.docs} label={b.typesPlural[group.type]} />
        </div>
      ))}
    </div>
  )
}

/* Three rows per type, the rest one tap away, so a big department stays short. */
function Group({
  docs,
  label,
}: {
  docs: ReturnType<typeof docsOf>
  label: string
}) {
  const lang = useLang()
  const b = useT().browse
  const [open, setOpen] = React.useState(false)
  const shown = open ? docs : docs.slice(0, 3)
  return (
    <div className="flex flex-col gap-2">
      <RowList>
        {shown.map((doc) => (
          <DocRow
            key={doc.id}
            doc={doc}
            lang={lang}
            showDepartment={false}
            showType={false}
          />
        ))}
      </RowList>
      {docs.length > 3 && !open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            "inline-flex min-h-11 w-fit items-center rounded-full px-3 text-sm font-medium underline underline-offset-4 hover:bg-accent",
            FOCUS
          )}
        >
          {b.dept.showAll(docs.length, label)}
        </button>
      ) : null}
    </div>
  )
}
