import { ArrowRight, ArrowDown } from "lucide-react"
import { Fragment } from "react"

export type FlowStep = {
  title: string
  detail?: string
  // Shown on the arrow that leads to the next step.
  via?: string
}

// A row of steps joined by arrows: horizontal from the sm breakpoint up, stacked below it.
const Flow = ({ steps, label }: { steps: FlowStep[]; label: string }) => (
  <ol
    aria-label={label}
    className="flex flex-col items-stretch sm:flex-row sm:items-stretch"
  >
    {steps.map((step, i) => (
      <Fragment key={step.title}>
        <li className="flex-1 rounded-2xl bg-card p-4 text-center ring-1 ring-border">
          <p className="font-semibold">{step.title}</p>
          {step.detail && (
            <p className="mt-0.5 text-sm text-muted-foreground">
              {step.detail}
            </p>
          )}
        </li>
        {i < steps.length - 1 && (
          <li
            aria-hidden
            className="flex flex-col items-center justify-center gap-0.5 px-1 py-2 text-xs text-muted-foreground sm:max-w-24 sm:py-0"
          >
            <ArrowDown className="size-4 sm:hidden" />
            <ArrowRight className="hidden size-4 sm:block" />
            {step.via && <span className="text-center">{step.via}</span>}
          </li>
        )}
      </Fragment>
    ))}
  </ol>
)

export default Flow
