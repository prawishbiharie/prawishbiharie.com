import type { ReactNode } from "react"

import CaseStudy from "@/components/case-study"
import Flow from "@/components/flow"
import HostingDiagram from "@/components/hosting-diagram"
import { cloudHostingMeta } from "@/content/seo"
import { usePageMeta } from "@/lib/use-page-meta"

const List = ({ children }: { children: ReactNode }) => (
  <ul className="list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted-foreground">
    {children}
  </ul>
)

const Table = ({
  caption,
  head,
  rows,
}: {
  caption: string
  head: string[]
  rows: string[][]
}) => (
  <div className="overflow-x-auto rounded-2xl bg-card ring-1 ring-border">
    <table className="w-full min-w-[34rem] text-left text-sm">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-border text-muted-foreground">
          {head.map((cell) => (
            <th key={cell} scope="col" className="px-4 py-3 font-medium">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, ...rest]) => (
          <tr key={first} className="border-b border-border last:border-0">
            <th
              scope="row"
              className="px-4 py-3 align-top font-semibold whitespace-nowrap"
            >
              {first}
            </th>
            {rest.map((cell) => (
              <td
                key={cell}
                className="px-4 py-3 align-top text-muted-foreground"
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

const CloudHosting = () => {
  usePageMeta(cloudHostingMeta.title, cloudHostingMeta.description)

  return (
    <CaseStudy
      title="Cloud Hosting"
      banner={{
        src: "/work/cloud-hosting-banner.svg",
        alt: "Cloud Hosting: a private Coolify control plane behind NetBird, with public and private worker nodes",
      }}
      intro={
        <>
          My own hosting platform: Coolify managing three VPS, built for secure
          hosting. The control plane is fully private and reached only through
          NetBird, public apps run on a public worker behind Cloudflare, and
          private apps run on a private worker.
        </>
      }
      sections={[
        {
          title: "Goals",
          body: (
            <List>
              <li>
                Keep the management plane off the internet completely, since
                whoever controls Coolify controls every server it deploys to.
              </li>
              <li>
                Keep the public attack surface to one server and two ports.
              </li>
              <li>
                Keep private apps unreachable from the internet by hosting them
                on a server that has no public ports at all.
              </li>
              <li>
                Layer the controls, so that one misconfigured firewall is not
                enough to expose anything.
              </li>
            </List>
          ),
        },
        {
          title: "Architecture",
          body: (
            <>
              <p className="mb-5 leading-relaxed text-pretty">
                Three VPS at one provider, split by trust level: a control plane
                that runs Coolify, a public worker for public apps and a private
                worker for private apps. A NetBird overlay joins them, and it is
                the only way in for administration.
              </p>
              <HostingDiagram />
            </>
          ),
        },
        {
          title: "Network and firewall",
          body: (
            <>
              <Table
                caption="What each server exposes to the internet and what it accepts over NetBird"
                head={[
                  "Server",
                  "Open to the internet",
                  "Reached over NetBird",
                  "Role",
                ]}
                rows={[
                  [
                    "Control plane",
                    "Nothing",
                    "Coolify interface, SSH",
                    "Deploys and manages every app",
                  ],
                  [
                    "Public worker",
                    "Ports 80 and 443",
                    "SSH, deployments from Coolify",
                    "Runs public apps",
                  ],
                  [
                    "Private worker",
                    "Nothing",
                    "SSH, deployments from Coolify, private apps (by access policy)",
                    "Runs private apps",
                  ],
                ]}
              />
              <div className="mt-4">
                <List>
                  <li>
                    The firewall is enforced twice: a firewall at the provider,
                    outside the server, and a host firewall on every server. A
                    mistake in one layer does not open a port.
                  </li>
                  <li>
                    Every port other than 80 and 443 on the public worker is
                    blocked, and nothing at all is open on the other two
                    servers.
                  </li>
                  <li>
                    SSH is allowed only from NetBird, so there is no SSH on the
                    public internet.
                  </li>
                  <li>
                    The servers talk to each other over the NetBird overlay, not
                    over the public internet.
                  </li>
                </List>
              </div>
            </>
          ),
        },
        {
          title: "How a request travels",
          body: (
            <div className="space-y-6">
              <div>
                <p className="mb-3 font-semibold">A public app</p>
                <Flow
                  label="Path of a request to a public app"
                  steps={[
                    { title: "Visitor", via: "HTTPS" },
                    {
                      title: "Cloudflare",
                      detail: "DNS and proxy",
                      via: "80, 443",
                    },
                    {
                      title: "Public worker",
                      detail: "reverse proxy",
                      via: "internal",
                    },
                    { title: "App container" },
                  ]}
                />
              </div>
              <div>
                <p className="mb-3 font-semibold">A private app</p>
                <Flow
                  label="Path of a request to a private app"
                  steps={[
                    {
                      title: "User device",
                      detail: "NetBird client",
                      via: "NetBird policy",
                    },
                    {
                      title: "Private worker",
                      detail: "reverse proxy",
                      via: "internal",
                    },
                    { title: "App container" },
                  ]}
                />
              </div>
            </div>
          ),
        },
        {
          title: "How a deployment works",
          body: (
            <>
              <Flow
                label="Path of a deployment from Git to a running container"
                steps={[
                  {
                    title: "Git repository",
                    detail: "app source",
                    via: "webhook or API",
                  },
                  {
                    title: "Coolify",
                    detail: "private control plane",
                    via: "SSH over NetBird",
                  },
                  { title: "Worker", detail: "public or private", via: "runs" },
                  { title: "App container" },
                ]}
              />
              <p className="mt-4 leading-relaxed text-pretty">
                Applications deploy from Git repositories. A webhook or an API
                call tells Coolify to deploy, and Coolify then deploys the app
                to the chosen worker over SSH through NetBird. Which worker an
                app is deployed to decides whether it is public or private.
              </p>
            </>
          ),
        },
        {
          title: "Operations",
          body: (
            <List>
              <li>
                Backups run on a schedule and are kept in two places: off-server
                backups, and snapshots at the VPS provider.
              </li>
              <li>
                Monitoring and alerts are in place for the servers and apps.
              </li>
              <li>
                Operating system security updates are applied automatically on
                the servers.
              </li>
            </List>
          ),
        },
        {
          title: "What happens when something fails",
          body: (
            <>
              <Table
                caption="Expected effect of each failure, from the design"
                head={["If this fails", "Still works", "Stops working"]}
                rows={[
                  [
                    "Control plane",
                    "Every app keeps running on the workers",
                    "Deployments, changes and the Coolify interface",
                  ],
                  [
                    "Public worker",
                    "Private apps and the control plane",
                    "Public apps (there is one public worker, no spare)",
                  ],
                  [
                    "Private worker",
                    "Public apps and the control plane",
                    "Private apps",
                  ],
                  [
                    "NetBird",
                    "Public apps keep serving through Cloudflare",
                    "Administration, SSH, deployments and private apps",
                  ],
                ]}
              />
              <p className="mt-3 text-sm text-muted-foreground">
                This is the behaviour the design implies, not measured outages.
              </p>
            </>
          ),
        },
        {
          title: "Design decisions",
          body: (
            <List>
              <li>
                <strong>A separate, private control plane.</strong> It is the
                one server that can change all the others, so it is the one with
                no public exposure.
              </li>
              <li>
                <strong>An overlay instead of open ports.</strong> SSH and the
                Coolify interface are reachable only through NetBird, which
                replaces exposed management ports with identity-based access.
              </li>
              <li>
                <strong>Workers split by trust level.</strong> Public and
                private apps never share a machine, so a problem on the public
                worker does not sit next to private workloads.
              </li>
              <li>
                <strong>Two firewall layers.</strong> The provider firewall and
                the host firewall each block everything except what the server
                needs.
              </li>
            </List>
          ),
        },
        {
          title: "Known limits and next steps",
          body: (
            <List>
              <li>
                One control plane means management has a single point of
                failure. Apps keep running without it, but nothing can be
                deployed.
              </li>
              <li>
                There is one worker of each kind, so there is no redundancy yet.
                A worker outage takes down that whole class of apps.
              </li>
              <li>
                NetBird is a dependency for administration, deployments and
                private apps, so its access policies are part of the security
                model and need the same care as the firewalls.
              </li>
              <li>
                Cloudflare is used for DNS and proxying only. Locking the public
                worker to Cloudflare&apos;s IP ranges, strict origin TLS and WAF
                rules are not in place yet.
              </li>
              <li>
                Everything is at one provider today. Servers at more than one
                provider are planned, and since the servers already talk over
                NetBird the network model stays the same.
              </li>
            </List>
          ),
        },
      ]}
      stack={[
        ["Platform", "Coolify, self-hosted"],
        ["Servers", "Three VPS: control plane, public worker, private worker"],
        ["Edge", "Cloudflare (DNS and proxy) in front of the public worker"],
        [
          "Access",
          "NetBird (ZTNA) to the private control plane, for SSH and between servers, with access policies for private apps",
        ],
        [
          "Firewall",
          "Provider firewall and a host firewall on every server; 80 and 443 open on the public worker only",
        ],
        ["Runtime", "Docker containers on Linux"],
        [
          "Operations",
          "Scheduled backups (off-server and provider snapshots), monitoring and alerts, automatic OS updates",
        ],
      ]}
      chips={[
        "Coolify",
        "NetBird",
        "ZTNA",
        "Cloudflare",
        "Docker",
        "Linux",
        "Multi-server",
        "VPS",
        "Firewall",
      ]}
    />
  )
}

export default CloudHosting
