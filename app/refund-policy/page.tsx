import type { Metadata } from "next"

import { A, LegalPage, List, Section, Strong, SupportEmail } from "@/components/legal/legal-page"
import { LEGAL } from "@/lib/legal"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Refund & Cancellation Policy — Zepa UI",
  description:
    "How to cancel a Zepa UI subscription, when you can get a refund for plans and templates, and how refunds are processed through Dodo Payments.",
  path: "/refund-policy",
})

export default function RefundPolicyPage() {
  const days = LEGAL.refundWindowDays

  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      intro={
        <p>
          We want you to be happy with what you buy from {LEGAL.brand}. Because our products are digital and delivered
          instantly, this policy explains clearly when a refund is available and how cancellation works. It is part
          of our <A href="/terms">Terms of Service</A>. Purchases are processed by {LEGAL.merchantOfRecord}, our
          merchant of record, which issues all refunds.
        </p>
      }
    >
      <Section title="Summary">
        <List>
          <li>Cancel your subscription any time; you keep access until the end of the period you paid for.</li>
          <li>
            New subscriptions: full refund within <Strong>{days} days</Strong> of your first payment if you have used
            no more than 3 paid installs.
          </li>
          <li>
            Renewals: full refund within <Strong>{days} days</Strong> of the renewal charge if you have not installed
            or copied any paid component since that renewal.
          </li>
          <li>Templates: refundable only before download, or if the template is faulty and we cannot fix it.</li>
          <li>Duplicate or accidental charges are always refunded in full.</li>
        </List>
      </Section>

      <Section title="1. Cancelling a subscription">
        <p>
          You can cancel at any time from your account&apos;s billing settings, from the link in your receipt email from{" "}
          {LEGAL.merchantOfRecord}, or by emailing <SupportEmail /> from the address on your account. Cancellation
          takes effect at the end of your current billing period:
        </p>
        <List>
          <li>You will not be charged again.</li>
          <li>You keep full access to your plan until the period ends.</li>
          <li>
            Components already installed in your projects stay licensed to you under the{" "}
            <A href="/license">Zepa license</A>.
          </li>
        </List>
        <p>
          Cancelling does not by itself give a refund for the current period. If you are within the refund window
          below, ask for a refund as well and we will cancel and refund together.
        </p>
      </Section>

      <Section title="2. Refunds for subscriptions">
        <p>
          <Strong>First purchase.</Strong> If you are not satisfied with a new plan, you can ask for a full refund
          within {days} days of your first payment, provided you have used no more than 3 paid component installs or
          copies. Once a refund is issued, the plan ends immediately and remaining access is removed.
        </p>
        <p>
          <Strong>Renewals.</Strong> If you forgot to cancel, you can ask for a full refund of a renewal charge within{" "}
          {days} days of the renewal, provided no paid component has been installed or copied since the renewal date.
        </p>
        <p>
          <Strong>Yearly plans.</Strong> The same rules apply. After the {days}-day window, yearly plans are not
          refundable for the remaining months, but you can cancel so the plan does not renew.
        </p>
        <p>
          <Strong>Upgrades and downgrades.</Strong> When you change plans, any price difference is handled
          proportionally by {LEGAL.merchantOfRecord} at checkout.
        </p>
      </Section>

      <Section title="3. Refunds for templates">
        <p>
          Templates are complete source-code packages that cannot be &ldquo;returned&rdquo; once downloaded. For that
          reason:
        </p>
        <List>
          <li>
            If you have <Strong>not downloaded</Strong> the template, you can get a full refund within {days} days of
            purchase.
          </li>
          <li>
            If the template is <Strong>faulty</Strong> — it does not install or run as described on its page, using the
            documented setup — tell us within {days} days. We will try to fix it first; if we cannot, we will refund
            you in full.
          </li>
          <li>
            Change of mind after download, or a template not matching an unlisted requirement, is not eligible for a
            refund. Please review the live preview and description before you buy.
          </li>
        </List>
      </Section>

      <Section title="4. Always refunded">
        <List>
          <li>Duplicate charges, or being charged after a confirmed cancellation.</li>
          <li>Charges you did not authorise (please also tell us so we can secure your account).</li>
          <li>
            A paid feature we permanently retire during your billing period — we refund the unused part of that period.
          </li>
          <li>A prolonged outage of paid features that we cannot resolve — refunded pro rata.</li>
        </List>
      </Section>

      <Section title="5. Not refundable">
        <List>
          <li>Requests made after the {days}-day window, except where this policy or the law says otherwise.</li>
          <li>Accounts suspended for breaching our Terms (for example sharing paid code or tokens).</li>
          <li>Enterprise work, which is covered by its own written agreement.</li>
        </List>
      </Section>

      <Section title="6. How to request a refund">
        <p>
          Email <SupportEmail /> from the address on your account with:
        </p>
        <List>
          <li>Your order or invoice number (in the receipt email from {LEGAL.merchantOfRecord}).</li>
          <li>What you bought and the purchase date.</li>
          <li>A short reason — it helps us improve, but it does not affect an eligible request.</li>
        </List>
        <p>
          We reply within {LEGAL.responseDays} business days. Approved refunds are issued through{" "}
          {LEGAL.merchantOfRecord} to the original payment method. Banks usually show the money within 5–10 business
          days, depending on your bank and country. Tax charged on the purchase is refunded with it.
        </p>
      </Section>

      <Section title="7. Chargebacks">
        <p>
          Please contact us before opening a dispute with your bank — we can almost always resolve it faster. When a
          chargeback is opened, access to the related plan or template is paused while it is reviewed.
        </p>
      </Section>

      <Section title="8. Your statutory rights">
        <p>
          Nothing in this policy limits rights you have under the consumer law of your country. Where the law gives you
          a longer or stronger right to a refund, that right applies.
        </p>
      </Section>
    </LegalPage>
  )
}
