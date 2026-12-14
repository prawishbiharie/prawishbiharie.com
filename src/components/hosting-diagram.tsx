import type { ReactNode } from "react"

const Box = ({
  x,
  y,
  w,
  h,
  title,
  lines = [],
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  lines?: string[]
}) => {
  const cx = x + w / 2
  const top = y + h / 2 - lines.length * 9 - 3
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={14}
        className="fill-card stroke-border"
        strokeWidth={1.5}
      />
      <text
        x={cx}
        y={top}
        textAnchor="middle"
        className="fill-foreground text-[17px] font-semibold"
      >
        {title}
      </text>
      {lines.map((line, i) => (
        <text
          key={line}
          x={cx}
          y={top + 22 + i * 18}
          textAnchor="middle"
          className="fill-muted-foreground text-[15px]"
        >
          {line}
        </text>
      ))}
    </g>
  )
}

const Zone = ({
  x,
  y,
  w,
  h,
  label,
}: {
  x: number
  y: number
  w: number
  h: number
  label: string
}) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={20}
      className="fill-none stroke-border"
      strokeWidth={1.5}
      strokeDasharray="2 6"
      strokeLinecap="round"
    />
    <text
      x={x + 20}
      y={y + 28}
      className="fill-muted-foreground text-[13px] font-medium tracking-wider uppercase"
    >
      {label}
    </text>
  </g>
)

const Arrow = ({ d }: { d: string }) => (
  <path
    d={d}
    fill="none"
    className="stroke-muted-foreground"
    strokeWidth={1.5}
    markerEnd="url(#arrowhead)"
  />
)

const Caption = ({ children }: { children: ReactNode }) => (
  <figcaption className="mt-3 text-center text-sm text-muted-foreground">
    {children}
  </figcaption>
)

// The three servers, the trust zones around them, and the NetBird overlay that joins them.
const HostingDiagram = () => (
  <figure>
    <svg
      viewBox="0 0 900 430"
      role="img"
      aria-label="Diagram: visitors reach the public worker through Cloudflare on ports 80 and 443. A user device reaches the control plane, the public worker and the private worker only through the NetBird overlay."
      className="h-auto w-full"
    >
      <defs>
        <marker
          id="arrowhead"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 1 L9 5 L0 9 z" className="fill-muted-foreground" />
        </marker>
      </defs>

      <Zone x={10} y={10} w={250} h={410} label="Internet" />
      <Box
        x={40}
        y={70}
        w={190}
        h={60}
        title="Visitors"
        lines={["public apps"]}
      />
      <Box
        x={40}
        y={190}
        w={190}
        h={60}
        title="Cloudflare"
        lines={["DNS and proxy"]}
      />
      <Box
        x={40}
        y={350}
        w={190}
        h={60}
        title="User device"
        lines={["NetBird client"]}
      />
      <Arrow d="M135 130 V188" />

      <Zone x={290} y={10} w={600} h={410} label="VPS provider" />
      <Box
        x={300}
        y={120}
        w={170}
        h={120}
        title="Public worker"
        lines={["public apps", "80, 443 open"]}
      />
      <Box
        x={490}
        y={120}
        w={170}
        h={120}
        title="Control plane"
        lines={["Coolify", "no public ports"]}
      />
      <Box
        x={680}
        y={120}
        w={170}
        h={120}
        title="Private worker"
        lines={["private apps", "no public ports"]}
      />

      <Arrow d="M230 220 H298" />
      <text
        x={264}
        y={212}
        textAnchor="middle"
        className="fill-muted-foreground text-[13px]"
      >
        80, 443
      </text>

      {[385, 575, 765].map((x) => (
        <path
          key={x}
          d={`M${x} 240 V320`}
          className="stroke-muted-foreground"
          strokeWidth={1.5}
        />
      ))}
      <rect
        x={300}
        y={320}
        width={550}
        height={64}
        rx={14}
        className="fill-highlight/15 stroke-highlight"
        strokeWidth={1.5}
        strokeDasharray="6 5"
      />
      <text
        x={575}
        y={348}
        textAnchor="middle"
        className="fill-foreground text-[17px] font-semibold"
      >
        NetBird overlay
      </text>
      <text
        x={575}
        y={368}
        textAnchor="middle"
        className="fill-muted-foreground text-[15px]"
      >
        SSH, Coolify to workers, server to server
      </text>
      <Arrow d="M230 380 H266 V352 H298" />
    </svg>
    <Caption>
      Only the public worker takes traffic from the internet. Everything else,
      including SSH and the Coolify interface, goes over NetBird.
    </Caption>
  </figure>
)

export default HostingDiagram
