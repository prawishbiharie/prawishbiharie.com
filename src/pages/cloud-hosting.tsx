import CaseStudy from "@/components/case-study"
import { cloudHostingMeta } from "@/content/seo"
import { usePageMeta } from "@/lib/use-page-meta"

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
          NetBird, public apps run on a public worker, and private apps run on
          a private worker.
        </>
      }
      sections={[
        {
          title: "What it does",
          body: (
            <ul className="list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted-foreground">
              <li>
                One Coolify instance acts as the control plane, so applications
                are deployed, configured and monitored from one place.
              </li>
              <li>
                It manages three VPS: the control plane, a public worker for
                public apps and a private worker for private apps. Workloads
                are separated by machine instead of sharing one host.
              </li>
              <li>
                Applications run as containers, deployed from a Git repository
                or an image.
              </li>
              <li>
                Exposure is a decision made for each application, not a
                default.
              </li>
            </ul>
          ),
        },
        {
          title: "Security model",
          body: (
            <ul className="list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted-foreground">
              <li>
                The control plane is fully private. Coolify is not exposed to
                the internet and is reached through NetBird, a zero-trust
                network access (ZTNA) service.
              </li>
              <li>
                Only the public worker accepts traffic from the internet, and
                only on ports 80 and 443. Every other port is blocked.
              </li>
              <li>
                SSH to the servers is allowed only from NetBird, so there is no
                SSH on the public internet.
              </li>
              <li>
                The servers talk to each other over a private network, not the
                public internet.
              </li>
            </ul>
          ),
        },
        {
          title: "Public or private",
          body: (
            <p className="leading-relaxed text-pretty">
              A public application runs on the public worker, the only server
              that takes web traffic from the internet. A private application
              runs on the private worker and is not exposed to the internet.
              Both are managed from the same Coolify instance, so which one an
              application is comes down to which worker it is deployed to.
            </p>
          ),
        },
      ]}
      stack={[
        ["Platform", "Coolify, self-hosted"],
        ["Servers", "Three VPS: control plane, public worker, private worker"],
        ["Access", "NetBird (ZTNA) to the private control plane and for SSH"],
        ["Firewall", "Ports 80 and 443 on the public worker only, all else blocked"],
        ["Runtime", "Docker containers on Linux"],
        ["Exposure", "Chosen per application: public or private"],
      ]}
      chips={["Coolify", "NetBird", "ZTNA", "Docker", "Linux", "Multi-server", "VPS", "Firewall"]}
    />
  )
}

export default CloudHosting
