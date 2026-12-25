import type { Metadata } from "next"

import { A, LegalPage, List, Section, Strong, SupportEmail } from "@/components/legal/legal-page"
import { LEGAL } from "@/lib/legal"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Contact — Zepa UI",
  description: "How to reach Zepa UI for support, billing, refunds, licensing, privacy and enterprise enquiries.",
  path: "/contact",
})

export default function ContactPage() {
  return (
    <LegalPage
      title="Contact"
      showDate={false}
      intro={
        <p>
          We are a small team and read every message. Email is the fastest way to reach us; we reply within{" "}
          {LEGAL.responseDays} business days, usually sooner.
        </p>
      }
    >
      <Section title="Email">
        <p className="text-lg">
          <SupportEmail />
        </p>
        <p>Please write from the email address on your Zepa account so we can find your plan or purchase.</p>
      </Section>

      <Section title="What to include">
        <List>
          <li>
            <Strong>Billing and refunds</Strong> — your order or invoice number from the {LEGAL.merchantOfRecord}{" "}
            receipt, and what you need. See the <A href="/refund-policy">Refund &amp; Cancellation Policy</A>.
          </li>
          <li>
            <Strong>Component problems</Strong> — the component name, your framework versions (Next.js, React,
            Tailwind) and the error you see.
          </li>
          <li>
            <Strong>Licensing</Strong> — a short description of how you plan to use the component or template.
          </li>
          <li>
            <Strong>Privacy requests</Strong> — what you would like us to access, correct or delete. See the{" "}
            <A href="/privacy">Privacy Policy</A>.
          </li>
          <li>
            <Strong>Security reports</Strong> — steps to reproduce. Please do not share details publicly until we
            have fixed the issue.
          </li>
        </List>
      </Section>

      <Section title="Enterprise and custom projects">
        <p>
          For websites and web applications built by our team, visit <A href="/enterprise">Enterprise</A> or email us
          with a short brief.
        </p>
      </Section>

      <Section title="Business details">
        <List>
          <li>
            <Strong>Brand</Strong> — {LEGAL.productName} ({LEGAL.domain})
          </li>
          <li>
            <Strong>Operated by</Strong> — {LEGAL.operatorName}
          </li>
          <li>
            <Strong>Address</Strong> — {LEGAL.postalAddress}
          </li>
          <li>
            <Strong>Payments</Strong> — processed by {LEGAL.merchantOfRecord} (merchant of record)
          </li>
        </List>
      </Section>
    </LegalPage>
  )
}
