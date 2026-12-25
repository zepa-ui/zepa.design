import type { Metadata } from "next"
import Link from "next/link"

import { A, LegalPage, List, Section, Strong } from "@/components/legal/legal-page"
import { LEGAL, PLANS } from "@/lib/legal"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Pricing — Zepa UI",
  description:
    "Zepa UI pricing: free components for everyone, Pro and Premium plans for premium components and AI prompts, and website templates sold individually.",
  path: "/pricing",
})

type Tier = {
  name: string
  price: string
  sub: string
  blurb: string
  features: string[]
  cta: { label: string; href: string }
  highlight?: boolean
}

const TIERS: Tier[] = [
  {
    name: PLANS.free.name,
    price: PLANS.free.price,
    sub: PLANS.free.period,
    blurb: "Everything in the free library.",
    features: [
      "All free components and sections",
      "Live previews and full source code",
      "Install with the shadcn CLI",
      "Free Zepa MCP server for AI editors",
      "Commercial use in your own projects",
    ],
    cta: { label: "Browse components", href: "/components" },
  },
  {
    name: PLANS.pro.name,
    price: PLANS.pro.priceMonthly,
    sub: `per month · or ${PLANS.pro.priceYearly} per year`,
    blurb: "For developers shipping polished sites.",
    features: [
      "Everything in Free",
      "Premium components and sections",
      `${PLANS.pro.installsPerMonth} premium installs per month`,
      "AI prompts for every premium component",
      "Updates while subscribed",
      "Cancel any time",
    ],
    cta: { label: "Get Pro", href: "/sign-up" },
    highlight: true,
  },
  {
    name: PLANS.premium.name,
    price: PLANS.premium.priceMonthly,
    sub: `per month · or ${PLANS.premium.priceYearly} per year`,
    blurb: "For studios and heavy users.",
    features: [
      "Everything in Pro",
      `${PLANS.premium.installsPerMonth} premium installs per month`,
      "Early access to new components",
      "Priority email support",
      "Cancel any time",
    ],
    cta: { label: "Get Premium", href: "/sign-up" },
  },
]

export default function PricingPage() {
  return (
    <LegalPage
      title="Pricing"
      showDate={false}
      intro={
        <p>
          Start free. Upgrade when you want premium components. Prices are in US dollars; your local currency and any
          applicable tax are shown at checkout by {LEGAL.merchantOfRecord}, our merchant of record.
        </p>
      }
    >
      <div className="grid gap-4 md:grid-cols-3">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className={`flex flex-col rounded-2xl border p-6 ${
              tier.highlight ? "border-zinc-500 bg-zinc-900/70" : "border-zinc-800 bg-zinc-950/60"
            }`}
          >
            <p className="text-sm font-medium text-zinc-300">{tier.name}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{tier.price}</p>
            <p className="mt-1 text-xs text-zinc-500">{tier.sub}</p>
            <p className="mt-4 text-sm text-zinc-400">{tier.blurb}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm text-zinc-300">
              {tier.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden className="text-zinc-500">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href={tier.cta.href}
              className={`mt-6 rounded-full px-4 py-2.5 text-center text-sm font-medium transition ${
                tier.highlight
                  ? "bg-white text-black hover:bg-zinc-200"
                  : "border border-zinc-700 text-zinc-200 hover:border-zinc-500"
              }`}
            >
              {tier.cta.label}
            </Link>
          </div>
        ))}
      </div>

      <Section title="Templates">
        <p>
          Complete, multi-page website templates built with Next.js and Tailwind CSS, sold individually from{" "}
          <Strong>{PLANS.templates.priceFrom}</Strong> as a one-time purchase. Each template has a live preview and
          includes the full source code, setup instructions and a license for unlimited projects.
        </p>
      </Section>

      <Section title="Enterprise">
        <p>
          Need a full website or web application built for your business? Enterprise projects are quoted separately —
          see <A href="/enterprise">Enterprise</A>.
        </p>
      </Section>

      <Section title="Questions">
        <List>
          <li>
            <Strong>Can I cancel any time?</Strong> Yes. You keep access until the end of the period you paid for. See
            the <A href="/refund-policy">Refund &amp; Cancellation Policy</A>.
          </li>
          <li>
            <Strong>What counts as an install?</Strong> Each premium component you copy or install counts once per
            billing period; reinstalling the same one is free.
          </li>
          <li>
            <Strong>Can I use components in client work?</Strong> Yes, in unlimited projects. You cannot resell the
            components themselves. See the <A href="/license">License</A>.
          </li>
          <li>
            <Strong>Who processes payments?</Strong> {LEGAL.merchantOfRecord}, which handles checkout, invoices and
            tax.
          </li>
        </List>
      </Section>
    </LegalPage>
  )
}
