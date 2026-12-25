import type { Metadata } from "next"

import { A, LegalPage, List, Section, Strong, SupportEmail } from "@/components/legal/legal-page"
import { LEGAL } from "@/lib/legal"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "License — Zepa UI",
  description:
    "What you can and cannot do with Zepa UI components and templates: personal and commercial use in your own projects, no resale or redistribution.",
  path: "/license",
})

export default function LicensePage() {
  return (
    <LegalPage
      title="License"
      intro={
        <p>
          In short: use {LEGAL.brand} components and templates in as many websites and apps as you like, for yourself
          or for clients, including commercial projects. Do not resell or redistribute the components themselves. This
          page explains the license in plain language; the full text of the free license is in the{" "}
          <A href="https://github.com/zepa-ui/zepa.design/blob/main/LICENSE">LICENSE file</A> on GitHub.
        </p>
      }
    >
      <Section title="1. Free components">
        <p>
          Free components are released under the <Strong>MIT License with the Commons Clause</Strong>, copyright{" "}
          {LEGAL.operatorName} ({LEGAL.productName}).
        </p>
        <List>
          <li>Use, copy, modify and ship them inside your own websites, apps and products.</li>
          <li>Use them in commercial work and in projects you build for clients.</li>
          <li>Keep the copyright and license notice in the source files.</li>
        </List>
      </Section>

      <Section title="2. Paid components and templates">
        <p>When you buy a plan or a template, you receive a license to:</p>
        <List>
          <li>Use the paid components and templates in unlimited End Products for yourself or your clients.</li>
          <li>Modify them as much as you need.</li>
          <li>
            Keep using components already built into your End Products after your subscription ends. New installs and
            updates require an active plan.
          </li>
        </List>
        <p>
          Paid licenses are personal to the account holder (or to the company that bought the plan, for the people
          covered by the plan) and cannot be transferred.
        </p>
      </Section>

      <Section title="3. What is not allowed (free and paid)">
        <List>
          <li>
            Selling, sublicensing or redistributing components or templates on their own, in bundles, or as part of
            another UI library, UI kit, template, theme marketplace or design system — in original, modified or ported
            form.
          </li>
          <li>Publishing paid source code in a public repository, gist, forum or file-sharing service.</li>
          <li>Sharing your account or install token so others can access paid components.</li>
          <li>Using the components to build a competing component library or template store.</li>
        </List>
        <p>
          A public repository of your own End Product (for example your portfolio site) may include free components.
          It must not include paid source code that others could copy out.
        </p>
      </Section>

      <Section title="4. Examples">
        <List>
          <li>
            <Strong>Allowed</Strong> — using a hero section on your startup&apos;s landing page; building ten client
            websites with Zepa components; editing a template into your own SaaS.
          </li>
          <li>
            <Strong>Not allowed</Strong> — uploading Zepa components to another component site; selling a
            &ldquo;UI kit&rdquo; made from Zepa components; reselling a Zepa template on a marketplace.
          </li>
        </List>
      </Section>

      <Section title="5. Third-party code and credits">
        <p>
          Some components use open-source packages (such as Framer Motion, GSAP or Three.js), which keep their own
          licenses. A few free components are adapted from openly shared demos; we credit the original creators on the
          component page and respect their licenses.
        </p>
      </Section>

      <Section title="6. Questions">
        <p>
          Not sure whether your use is covered? Ask us at <SupportEmail /> before you ship. See also our{" "}
          <A href="/terms">Terms of Service</A>.
        </p>
      </Section>
    </LegalPage>
  )
}
