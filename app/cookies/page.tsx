import type { Metadata } from "next"

import { A, LegalPage, List, Section, Strong, SupportEmail } from "@/components/legal/legal-page"
import { LEGAL } from "@/lib/legal"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy — Zepa UI",
  description: "Which cookies Zepa UI uses, why, and how to control them.",
  path: "/cookies",
})

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro={
        <p>
          Cookies are small text files a website stores in your browser. {LEGAL.brand} uses a small number of cookies
          to keep you signed in and to understand how the site is used. We do not use advertising cookies and we do
          not sell data. This policy should be read with our <A href="/privacy">Privacy Policy</A>.
        </p>
      }
    >
      <Section title="1. Cookies we use">
        <p>
          <Strong>Strictly necessary</Strong> — set by our sign-in provider, Clerk, to keep you securely signed in,
          protect against forged requests and remember your session. The site cannot work properly without them, so
          they do not need consent.
        </p>
        <p>
          <Strong>Analytics</Strong> — set by Google Analytics (cookies whose names start with <code>_ga</code>) to
          count visits and see which pages and components are popular. They help us decide what to build next.
        </p>
        <p>
          <Strong>Preferences</Strong> — we may store small settings, such as your theme, in your browser&apos;s local
          storage. This stays on your device.
        </p>
        <p>
          <Strong>Checkout</Strong> — when you pay, you are on {LEGAL.merchantOfRecord}&apos; checkout page, which sets
          its own cookies under its own policies.
        </p>
      </Section>

      <Section title="2. How long they last">
        <List>
          <li>Session cookies are deleted when you close your browser or sign out.</li>
          <li>Sign-in cookies last as long as your session, up to the limit set by Clerk.</li>
          <li>Google Analytics cookies last up to 2 years unless you delete them.</li>
        </List>
      </Section>

      <Section title="3. Controlling cookies">
        <List>
          <li>
            You can block or delete cookies in your browser settings. Blocking strictly necessary cookies will stop you
            from signing in.
          </li>
          <li>
            You can opt out of Google Analytics on every site with Google&apos;s{" "}
            <A href="https://tools.google.com/dlpage/gaoptout">browser add-on</A>.
          </li>
          <li>Where the law requires it, we ask for your consent before setting analytics cookies.</li>
        </List>
      </Section>

      <Section title="4. Contact">
        <p>
          Questions about cookies: <SupportEmail />.
        </p>
      </Section>
    </LegalPage>
  )
}
