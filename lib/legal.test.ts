import { describe, expect, it } from "vitest"

import { LEGAL, PLANS } from "./legal"

/**
 * Guard rail: the policy and pricing pages must never ship with placeholder
 * values. Dodo's reviewers (and customers) read these pages.
 */
function findPlaceholders(value: unknown, path: string, out: string[]) {
  if (typeof value === "string") {
    if (/TODO/i.test(value)) out.push(path)
    return
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      findPlaceholders(child, `${path}.${key}`, out)
    }
  }
}

describe("legal + pricing config", () => {
  it("has no TODO placeholders left", () => {
    const missing: string[] = []
    findPlaceholders(LEGAL, "LEGAL", missing)
    findPlaceholders(PLANS, "PLANS", missing)
    expect(missing, `Fill these in lib/legal.ts: ${missing.join(", ")}`).toEqual([])
  })

  it("uses a real-looking support email", () => {
    expect(LEGAL.supportEmail).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
  })

  it("has a sane refund window", () => {
    expect(LEGAL.refundWindowDays).toBeGreaterThanOrEqual(1)
    expect(LEGAL.refundWindowDays).toBeLessThanOrEqual(30)
  })
})
