import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  DEFAULT_PUBLIC_PHONE_E164,
  PUBLIC_PHONE,
  resolvePublicPhone,
} from "../src/lib/public-phone";

const CURRENT = { tel: "+18199137727", display: "819-913-7727", paren: "(819) 913-7727" };

describe("public phone (MIMT cutover preparation)", () => {
  it("keeps the client's current number by default", () => {
    expect(DEFAULT_PUBLIC_PHONE_E164).toBe(CURRENT.tel);
    expect(resolvePublicPhone(undefined)).toEqual(CURRENT);
    expect(resolvePublicPhone("")).toEqual(CURRENT);
    expect(resolvePublicPhone("   ")).toEqual(CURRENT);
    // The test build sets no VITE_PUBLIC_PHONE: the live number must not change.
    expect(PUBLIC_PHONE).toEqual(CURRENT);
  });

  it("accepts common NANP formats for an explicit override", () => {
    const expected = { tel: "+15145550123", display: "514-555-0123", paren: "(514) 555-0123" };
    for (const raw of [
      "514-555-0123",
      "+15145550123",
      "1 (514) 555-0123",
      "514.555.0123",
      "5145550123",
    ]) {
      expect(resolvePublicPhone(raw)).toEqual(expected);
    }
  });

  it("falls back to the current number on any invalid value", () => {
    for (const raw of [
      "514-555-012",
      "+44 20 7946 0958",
      "114-555-0123",
      "514-155-0123",
      "514-555-0123 ext 2",
      "abc",
      5145550123,
    ]) {
      expect(resolvePublicPhone(raw)).toEqual(CURRENT);
    }
  });

  it("leaves no hard-coded phone number in the source outside public-phone.ts", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const p = join(dir, name);
        if (statSync(p).isDirectory()) walk(p);
        else if (
          /\.(ts|tsx)$/.test(name) &&
          !p.endsWith("public-phone.ts") &&
          !p.endsWith("routeTree.gen.ts")
        ) {
          const text = readFileSync(p, "utf8");
          if (/\(?819\)?[-. ]?913[-. ]?7727|18199137727/.test(text)) offenders.push(p);
        }
      }
    };
    walk(join(__dirname, "..", "src"));
    expect(offenders).toEqual([]);
  });
});
