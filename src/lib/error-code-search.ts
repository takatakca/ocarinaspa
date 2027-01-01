import { SPA_ERROR_CODES } from "@/data/spaErrorCodes";
import { findErrorCode } from "@/lib/spa-prediagnostic";

function normalize(text: string) {
  return text
    .toLocaleLowerCase("fr-CA")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const index = SPA_ERROR_CODES.map((entry) => ({
  entry,
  text: normalize([entry.code, entry.title, entry.meaning, ...entry.causes].join(" ")),
}));

export function searchErrorCodes(query: string) {
  if (!query.trim()) return SPA_ERROR_CODES;
  // An exact display code (including an alias) identifies one existing article.
  const exact = findErrorCode(query);
  if (exact) return [exact];
  const phrase = normalize(query);
  if (!phrase) return [];
  const words = phrase.split(" ");
  return index
    .filter(({ text }) => words.every((word) => text.includes(word)))
    .map(({ entry }) => entry);
}
