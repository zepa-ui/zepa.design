import Link from "next/link"
import type { ReactNode } from "react"

import { Footer } from "@/components/landing/footer"
import { Navbar } from "@/components/landing/navbar"
import { LEGAL, POLICY_LINKS } from "@/lib/legal"

/**
 * Shared shell for Terms, Privacy, Refund, Cookies, License, Contact and
 * Pricing. Plain server-rendered text: readable, printable, indexable, and
 * nothing for a reviewer's browser to fail to load.
 */

export function LegalPage({
  title,
  intro,
  children,
  showDate = true,
}: {
  title: string
  intro?: ReactNode
  children: ReactNode
  showDate?: boolean
}) {
  return (
    <main className="min-h-screen bg-landing">
      <Navbar />
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:pt-36">
        <nav aria-label="Policies" className="mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {POLICY_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-zinc-500 transition hover:text-zinc-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h1>
        {showDate && (
          <p className="mt-3 text-sm text-zinc-500">
            Effective {LEGAL.effectiveDate} · Last updated {LEGAL.effectiveDate}
          </p>
        )}
        {intro && <div className="mt-6 text-base leading-7 text-zinc-300">{intro}</div>}

        <div className="mt-10 space-y-10">{children}</div>
      </div>
      <Footer />
    </main>
  )
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <div className="mt-3 space-y-4 text-[15px] leading-7 text-zinc-400">{children}</div>
    </section>
  )
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-zinc-600">{children}</ul>
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-medium text-zinc-200">{children}</strong>
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http") || href.startsWith("mailto:")
  return external ? (
    <a
      href={href}
      className="text-zinc-200 underline decoration-zinc-600 underline-offset-2 hover:decoration-zinc-300"
      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  ) : (
    <Link
      href={href}
      className="text-zinc-200 underline decoration-zinc-600 underline-offset-2 hover:decoration-zinc-300"
    >
      {children}
    </Link>
  )
}

export function SupportEmail() {
  return <A href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</A>
}
