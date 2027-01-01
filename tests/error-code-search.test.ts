import { describe, expect, it } from "vitest";
import { SPA_ERROR_CODES } from "@/data/spaErrorCodes";
import { searchErrorCodes } from "@/lib/error-code-search";

const codes = (query: string) => searchErrorCodes(query).map((entry) => entry.code);

describe("local spa error code search", () => {
  it("preserves the complete catalogue for an empty search only", () => {
    expect(searchErrorCodes("")).toEqual(SPA_ERROR_CODES);
    expect(searchErrorCodes(" \n\t ")).toEqual(SPA_ERROR_CODES);
    for (const query of [" -- / ?! ", "…", "XYZ-999", "débit XYZ999"]) {
      expect(searchErrorCodes(query)).toEqual([]);
    }
  });

  it("prefers each exact code over its mentions in descriptions of other codes", () => {
    for (const entry of SPA_ERROR_CODES) {
      expect(searchErrorCodes(entry.code.toLowerCase())).toEqual([entry]);
    }
    // LF mentions FLO in its meaning. A code by itself still selects only FLO.
    expect(codes(" F.L-O ")).toEqual(["FLO"]);
    expect(codes("FLO consécutives")).toContain("LF");
  });

  it.each([
    ["DRY", "DR"],
    ["d-r.y", "DR"],
    ["SNA", "SN"],
    ["sn a", "SN"],
    ["SNB", "SN"],
    ["sn-b", "SN"],
  ])("resolves the display alias %s to %s", (query, code) => {
    expect(codes(query)).toEqual([code]);
  });

  it("matches accents, case and apostrophe variants in catalogue order", () => {
    const results = codes("débit");
    expect(results).toEqual(expect.arrayContaining(["FLO", "FLC", "LF"]));
    expect(codes("DEBIT")).toEqual(results);
    expect(codes("de\u0301bit")).toEqual(results);
    const ordered = SPA_ERROR_CODES.filter((entry) => results.includes(entry.code));
    expect(searchErrorCodes("debit")).toEqual(ordered);
    expect(codes("débit d'eau")).toContain("FLO");
    expect(codes("DEBIT D’EAU")).toEqual(codes("débit d'eau"));
  });

  it("combines terms across title, meaning and causes within one entry in any order", () => {
    const matches = codes("gel congelation electrique");
    expect(matches).toContain("ICE");
    expect(codes("ÉLECTRIQUE   gel congélation")).toEqual(matches);
    expect(codes("gel pincé")).toEqual([]);
  });
});
