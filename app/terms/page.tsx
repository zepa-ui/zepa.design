import type { Metadata } from "next"

import { A, LegalPage, List, Section, Strong, SupportEmail } from "@/components/legal/legal-page"
import { LEGAL } from "@/lib/legal"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service — Zepa UI",
  description:
    "The terms that govern your use of Zepa UI (zepa.design): free and paid UI components, templates, accounts, billing through Dodo Payments, licensing and acceptable use.",
  path: "/terms",
})

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) are an agreement between you and {LEGAL.operatorName},{" "}
          {LEGAL.operatorType} trading as <Strong>{LEGAL.brand}</Strong> (&ldquo;Zepa&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;). They apply to the website at {LEGAL.domain}, the component registry, the command-line
          install endpoints, the Zepa MCP server, and every free or paid product we offer (together, the
          &ldquo;Service&rdquo;). By creating an account, installing a component, or making a purchase, you agree to
          these Terms. If you do not agree, please do not use the Service.
        </p>
      }
    >
      <Section title="1. What Zepa is">
        <p>
          Zepa is a library of React user-interface components, sections and website templates for developers and
          designers, built for Next.js, Tailwind CSS and the shadcn/ui command-line tool. You can preview every
          component on {LEGAL.domain}, copy its source code, or install it into your own project.
        </p>
        <List>
          <li>
            <Strong>Free components</Strong> — available to everyone at no cost under the{" "}
            <A href="/license">Zepa license</A>. Copying code or installing from the website requires a free account.
          </li>
          <li>
            <Strong>Paid plans</Strong> — recurring subscriptions that unlock additional premium components, AI prompts
            and a monthly allowance of component installs, as described on the <A href="/pricing">pricing page</A>.
          </li>
          <li>
            <Strong>Templates</Strong> — complete website templates sold individually as one-time digital purchases.
          </li>
          <li>
            <Strong>Enterprise</Strong> — custom design and development work. Enterprise engagements are agreed in a
            separate written proposal or contract and are not sold or paid for through the website checkout.
          </li>
        </List>
        <p>
          Everything we sell is delivered digitally and immediately after purchase: access to components in your
          browser and through the install command, and downloadable files for templates. Nothing is shipped
          physically.
        </p>
      </Section>

      <Section title="2. Definitions">
        <List>
          <li>
            <Strong>Account</Strong> — your Zepa user account, created through our authentication provider.
          </li>
          <li>
            <Strong>Component</Strong> — any UI component, block, section, hook, animation or related code published
            on Zepa, including demo files and its preview.
          </li>
          <li>
            <Strong>Template</Strong> — a complete multi-page website project sold as a downloadable package.
          </li>
          <li>
            <Strong>Plan</Strong> — a paid subscription tier listed on the pricing page.
          </li>
          <li>
            <Strong>Install</Strong> — delivery of a component&apos;s source code to you through the install command,
            the copy button or the MCP server.
          </li>
          <li>
            <Strong>End Product</Strong> — a website, application or product you build in which a component or
            template is incorporated as one part of a larger work.
          </li>
        </List>
      </Section>

      <Section title="3. Eligibility and your account">
        <p>
          You must be at least 18 years old, or the age of legal majority where you live, to buy a plan or template.
          If you use the Service for a company, you confirm you are authorised to accept these Terms on its behalf.
        </p>
        <List>
          <li>Give accurate information and keep your email address up to date.</li>
          <li>
            Keep your login and any personal install token secret. Tokens identify you; you are responsible for
            activity that uses them.
          </li>
          <li>
            One account is for one person. Accounts, plans and tokens may not be shared, sold or transferred unless a
            plan explicitly includes multiple seats.
          </li>
          <li>
            Tell us straight away at <SupportEmail /> if you believe your account or token has been compromised. You
            can revoke tokens from your account at any time.
          </li>
        </List>
      </Section>

      <Section title="4. Licence to use components and templates">
        <p>
          Components and templates are licensed, not sold. Subject to these Terms and the{" "}
          <A href="/license">Zepa license</A>, we grant you a worldwide, non-exclusive, non-transferable licence to
          use, modify and include components and templates in End Products, including commercial End Products for
          yourself or your clients.
        </p>
        <p>You may not:</p>
        <List>
          <li>
            Sell, sublicense, redistribute or publish components or templates on their own, in a bundle, or as part of
            another component library, UI kit, template marketplace or design system, whether in original or modified
            form.
          </li>
          <li>Make paid components or templates available for others to download or copy.</li>
          <li>Use components to build a product that competes with Zepa by offering the same components.</li>
          <li>Remove copyright notices or licence headers from source files.</li>
        </List>
        <p>
          Your licence to paid components you installed while subscribed continues after your plan ends, for End
          Products you built during the subscription. Access to new installs, updates and paid features stops when
          the plan ends.
        </p>
      </Section>

      <Section title="5. Paid plans, billing and taxes">
        <p>
          Payments are processed by <Strong>{LEGAL.merchantOfRecord}</Strong>, which acts as the merchant of record
          for all purchases. {LEGAL.merchantOfRecord} handles the checkout, payment methods, invoices, and the
          calculation, collection and remittance of applicable sales tax, VAT or GST. Your purchase is also subject to{" "}
          {LEGAL.merchantOfRecord}&apos; own terms, shown at checkout. We never see or store your full card details.
        </p>
        <List>
          <li>
            Prices are shown on the <A href="/pricing">pricing page</A> in US dollars. The final amount, including
            tax and your local currency, is shown at checkout before you pay.
          </li>
          <li>
            Subscriptions renew automatically at the end of each billing period (monthly or yearly) until you cancel.
            You authorise the recurring charge when you subscribe.
          </li>
          <li>
            If a renewal payment fails, we and {LEGAL.merchantOfRecord} may retry it. Paid features may be paused until
            payment succeeds.
          </li>
          <li>
            We may change prices for future billing periods. We will email you at least 14 days before a price change
            affects your subscription, and you can cancel before it takes effect.
          </li>
          <li>Template purchases are one-time payments and do not renew.</li>
        </List>
      </Section>

      <Section title="6. Cancellation and refunds">
        <p>
          You can cancel a subscription at any time from your account or by emailing <SupportEmail />. Cancellation
          stops future renewals; you keep paid access until the end of the period you have already paid for. Refunds
          are handled under our <A href="/refund-policy">Refund &amp; Cancellation Policy</A>, which forms part of these
          Terms.
        </p>
      </Section>

      <Section title="7. Install allowances and fair use">
        <p>
          Each plan includes a monthly allowance of component installs, shown on the pricing page. Reinstalling the
          same component within the same billing period does not use your allowance again. Allowances reset at the
          start of each billing period and unused installs do not roll over.
        </p>
        <p>
          To keep the Service fast and fair, we apply rate limits. Automated bulk downloading, scraping, or attempts
          to collect the whole library are not allowed and may lead to suspension.
        </p>
      </Section>

      <Section title="8. Acceptable use">
        <p>When using the Service you agree not to:</p>
        <List>
          <li>Break any law, or infringe anyone&apos;s intellectual property or privacy.</li>
          <li>
            Bypass, disable or interfere with sign-in, payment, licensing, rate limiting or other security features.
          </li>
          <li>Share, publish or resell install tokens, account access or paid source code.</li>
          <li>Probe, scan or test the Service for vulnerabilities without our written permission.</li>
          <li>Upload malware, or use the Service to send spam or harmful content.</li>
          <li>Impersonate another person, or misrepresent your connection with Zepa.</li>
        </List>
        <p>
          If you find a security issue, please report it privately to <SupportEmail /> so we can fix it.
        </p>
      </Section>

      <Section title="9. Submissions and feedback">
        <p>
          If you submit a component or other content to Zepa, you confirm you own it or have the right to submit it,
          and you grant us a worldwide, royalty-free licence to review, modify, publish and distribute it as part of
          the Service under the Zepa license. If you send us ideas or feedback, we may use them without any obligation
          to you.
        </p>
      </Section>

      <Section title="10. Our intellectual property">
        <p>
          Zepa, the Zepa name and logo, the website design, the component library as a collection, previews, videos,
          prompts and documentation belong to us or our licensors. Except for the licence in section 4, nothing in
          these Terms transfers any ownership to you. Some free components are inspired by or adapted from publicly
          shared open-source demos; where that is the case we credit the original authors and respect their licences.
        </p>
      </Section>

      <Section title="11. Third-party services">
        <p>
          The Service relies on third parties, including our authentication provider, hosting provider, database
          provider, analytics provider and {LEGAL.merchantOfRecord}. Some components depend on third-party open-source
          packages, which are governed by their own licences. We are not responsible for third-party services or
          packages, but we choose them carefully. See our <A href="/privacy">Privacy Policy</A> for how they handle
          data.
        </p>
      </Section>

      <Section title="12. Availability and changes to the Service">
        <p>
          We work to keep the Service available and up to date but do not guarantee it will be uninterrupted or error
          free. We may add, change or retire components, features or plans. If we retire a paid feature you are
          paying for, we will tell you in advance and, where appropriate, offer a pro-rata refund for the unused part
          of your billing period.
        </p>
      </Section>

      <Section title="13. Disclaimers">
        <p>
          Components and templates are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. They are building
          blocks: you are responsible for reviewing, testing and securing anything you ship, including accessibility,
          performance, compatibility with your stack and compliance with laws that apply to your End Product. To the
          maximum extent permitted by law, we disclaim all warranties, express or implied, including merchantability,
          fitness for a particular purpose and non-infringement.
        </p>
      </Section>

      <Section title="14. Limitation of liability">
        <p>
          To the maximum extent permitted by law, Zepa will not be liable for any indirect, incidental, special,
          consequential or punitive damages, or for lost profits, revenue, data or goodwill. Our total liability for
          any claim relating to the Service is limited to the amount you paid us in the 12 months before the claim.
          Nothing in these Terms limits liability that cannot be limited by law, or your statutory rights as a
          consumer.
        </p>
      </Section>

      <Section title="15. Indemnity">
        <p>
          You agree to defend and indemnify Zepa against claims, losses and costs (including reasonable legal fees)
          arising from your breach of these Terms, your End Products, or your misuse of the Service.
        </p>
      </Section>

      <Section title="16. Suspension and termination">
        <p>
          You can stop using the Service and delete your account at any time. We may suspend or close an account that
          breaches these Terms, misuses the Service, or creates legal or security risk, and we will tell you why unless
          the law or a security concern prevents it. Sections 4 (for components already in your End Products), 10, 13,
          14, 15 and 17 survive termination.
        </p>
      </Section>

      <Section title="17. Governing law and disputes">
        <p>
          These Terms are governed by the laws of {LEGAL.governingLaw}. Before starting any formal dispute, please
          contact us at <SupportEmail /> so we can try to resolve it informally within 30 days. If we cannot, the
          courts of {LEGAL.jurisdictionCity}, {LEGAL.governingLaw} have exclusive jurisdiction, except where consumer
          law in your country gives you the right to bring a claim locally.
        </p>
      </Section>

      <Section title="18. Changes to these Terms">
        <p>
          We may update these Terms as the Service changes. We will change the date at the top of this page and, for
          material changes, notify account holders by email or on the website at least 14 days before they take
          effect. Continuing to use the Service after that date means you accept the updated Terms.
        </p>
      </Section>

      <Section title="19. Contact">
        <p>
          {LEGAL.brand} is operated by {LEGAL.operatorName}, {LEGAL.postalAddress}. Questions about these Terms:{" "}
          <SupportEmail />, or see the <A href="/contact">contact page</A>.
        </p>
      </Section>
    </LegalPage>
  )
}
