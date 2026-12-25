import type { Metadata } from "next"

import { A, LegalPage, List, Section, Strong, SupportEmail } from "@/components/legal/legal-page"
import { LEGAL } from "@/lib/legal"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy — Zepa UI",
  description:
    "How Zepa UI collects, uses, stores and protects personal data, which service providers we use, and the rights you have over your data.",
  path: "/privacy",
})

const PROCESSORS = [
  {
    name: "Clerk",
    role: "Sign-up, sign-in and session management",
    data: "Name, email, profile image, sign-in method, session and device data",
  },
  {
    name: "Neon",
    role: "Our application database",
    data: "Your user id, email, display name, bookmarks, likes, plan, purchases, install usage",
  },
  {
    name: "Netlify",
    role: "Website hosting and server functions",
    data: "IP address, request logs, browser information",
  },
  {
    name: LEGAL.merchantOfRecord,
    role: "Merchant of record: checkout, payments, invoices, tax",
    data: "Name, email, billing address, payment details (we never receive full card numbers)",
  },
  {
    name: "Google Analytics",
    role: "Anonymous usage statistics",
    data: "Pages viewed, approximate location, device and browser, cookie identifiers",
  },
  {
    name: "Cloudinary",
    role: "Image and video delivery",
    data: "IP address and request data when media loads",
  },
] as const

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what personal data {LEGAL.brand} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects when you
          use {LEGAL.domain}, our install endpoints and our MCP server, why we collect it, who we share it with, and
          the choices and rights you have. {LEGAL.brand} is operated by {LEGAL.operatorName}, who is the data
          controller for the purposes of this policy. We collect as little as we need to run the Service, and we do
          not sell your personal data.
        </p>
      }
    >
      <Section title="1. Data we collect">
        <p>
          <Strong>Information you give us</Strong>
        </p>
        <List>
          <li>
            <Strong>Account details</Strong> — your name, email address and profile picture when you sign up with
            email or a social login such as Google or GitHub.
          </li>
          <li>
            <Strong>Purchase details</Strong> — when you buy a plan or template, {LEGAL.merchantOfRecord} collects your
            billing name, email, address and payment method. We receive the order details (what you bought, amount,
            date, subscription status) but never your full card number.
          </li>
          <li>
            <Strong>Messages</Strong> — anything you send us by email, the contact page or an enterprise enquiry.
          </li>
          <li>
            <Strong>Submissions</Strong> — components or content you submit for publication.
          </li>
        </List>
        <p>
          <Strong>Information collected automatically</Strong>
        </p>
        <List>
          <li>
            <Strong>Activity in your account</Strong> — bookmarks, likes, components you copy or install, and install
            counts used for plan allowances.
          </li>
          <li>
            <Strong>Technical data</Strong> — IP address, browser type, device, operating system, referring page and
            timestamps. We use the IP address briefly for security and rate limiting.
          </li>
          <li>
            <Strong>Analytics</Strong> — pages viewed and how the site is used, collected with Google Analytics using
            cookies. See our <A href="/cookies">Cookie Policy</A>.
          </li>
          <li>
            <Strong>Install tokens</Strong> — if you create a personal install token, we store only a one-way hash of
            it, never the token itself.
          </li>
        </List>
        <p>We do not knowingly collect sensitive personal data, and we ask you not to send it to us.</p>
      </Section>

      <Section title="2. How we use your data">
        <List>
          <li>To create and secure your account and keep you signed in.</li>
          <li>To provide components, installs, templates and the features of your plan.</li>
          <li>To process purchases, renewals, cancellations and refunds with {LEGAL.merchantOfRecord}.</li>
          <li>To count installs against your monthly allowance and prevent abuse.</li>
          <li>To answer support requests and send essential service emails (receipts, renewal and security notices).</li>
          <li>To understand which components are popular and improve the library.</li>
          <li>To detect fraud, enforce our <A href="/terms">Terms</A> and meet legal and tax obligations.</li>
        </List>
        <p>
          We only send marketing emails if you have opted in, and every marketing email has an unsubscribe link.
        </p>
      </Section>

      <Section title="3. Legal bases (EEA, UK and similar laws)">
        <List>
          <li>
            <Strong>Contract</Strong> — to provide your account, plan and purchases.
          </li>
          <li>
            <Strong>Legitimate interests</Strong> — to secure the Service, prevent abuse, and improve the product in
            ways you would reasonably expect.
          </li>
          <li>
            <Strong>Consent</Strong> — for analytics cookies where consent is required, and for marketing emails. You
            can withdraw consent at any time.
          </li>
          <li>
            <Strong>Legal obligation</Strong> — to keep financial and tax records.
          </li>
        </List>
      </Section>

      <Section title="4. Who we share data with">
        <p>
          We share personal data only with the service providers below, who process it on our behalf to run the
          Service, and only as much as each one needs.
        </p>
        <div className="overflow-x-auto rounded-xl border border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900/60 text-zinc-300">
              <tr>
                <th className="px-4 py-3 font-medium">Provider</th>
                <th className="px-4 py-3 font-medium">Purpose</th>
                <th className="px-4 py-3 font-medium">Data involved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {PROCESSORS.map((p) => (
                <tr key={p.name}>
                  <td className="px-4 py-3 text-zinc-200">{p.name}</td>
                  <td className="px-4 py-3">{p.role}</td>
                  <td className="px-4 py-3">{p.data}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          We may also disclose data if required by law, to protect the rights and safety of our users or the public,
          or as part of a business transfer (for example if Zepa becomes part of a registered company), in which case
          this policy will continue to apply.
        </p>
      </Section>

      <Section title="5. International transfers">
        <p>
          Our providers may store and process data outside your country, including in the United States, the European
          Union and India. Where required, transfers are protected by the providers&apos; standard contractual clauses
          or equivalent safeguards.
        </p>
      </Section>

      <Section title="6. How long we keep data">
        <List>
          <li>
            <Strong>Account data</Strong> — for as long as your account is open. When you delete your account, your
            profile, bookmarks and likes are deleted from our database.
          </li>
          <li>
            <Strong>Purchase and tax records</Strong> — kept for as long as tax and accounting law requires (usually up
            to 8 years), even after you delete your account.
          </li>
          <li>
            <Strong>Server logs and rate-limit data</Strong> — kept for a short period, normally no more than 30 days.
          </li>
          <li>
            <Strong>Backups</Strong> — encrypted database backups are kept for up to 14 days and then deleted.
          </li>
        </List>
      </Section>

      <Section title="7. How we protect data">
        <p>
          All traffic uses HTTPS. Passwords and sign-in are handled by Clerk; we never see your password. Payment
          details are handled by {LEGAL.merchantOfRecord}. Install tokens are stored as hashes. Access to our systems is
          limited to the operator and protected with two-factor authentication, and backups are encrypted. No system
          is perfectly secure, but if a breach affects your data we will notify you and the relevant authorities as
          the law requires.
        </p>
      </Section>

      <Section title="8. Your rights">
        <p>Depending on where you live, you have some or all of these rights:</p>
        <List>
          <li>Access a copy of the personal data we hold about you.</li>
          <li>Correct inaccurate data (you can update most details in your account).</li>
          <li>Delete your data and your account.</li>
          <li>Object to or restrict certain processing, and withdraw consent.</li>
          <li>Receive your data in a portable format.</li>
          <li>Complain to your local data protection authority.</li>
        </List>
        <p>
          <Strong>India (Digital Personal Data Protection Act, 2023)</Strong> — you may request information about,
          correction or erasure of your personal data, nominate another person to exercise your rights, and raise a
          grievance with us. <Strong>California (CCPA/CPRA)</Strong> — you may request to know and delete your
          personal information; we do not sell or share personal information for cross-context behavioural
          advertising. <Strong>EEA/UK (GDPR)</Strong> — the rights listed above apply.
        </p>
        <p>
          To exercise any right, email <SupportEmail /> from the address linked to your account. We reply within 30
          days and will not treat you differently for using your rights.
        </p>
      </Section>

      <Section title="9. Grievance contact">
        <p>
          For privacy questions or grievances, contact {LEGAL.operatorName}, {LEGAL.postalAddress}, at{" "}
          <SupportEmail />. We acknowledge grievances within {LEGAL.responseDays} business days.
        </p>
      </Section>

      <Section title="10. Children">
        <p>
          The Service is meant for developers and is not directed at children under 13 (or under 18 for purchases). We
          do not knowingly collect data from children. If you believe a child has given us personal data, contact us
          and we will delete it.
        </p>
      </Section>

      <Section title="11. Changes to this policy">
        <p>
          We will update this page when our practices change and change the date at the top. For significant changes
          we will notify account holders by email or on the website before they take effect.
        </p>
      </Section>
    </LegalPage>
  )
}
