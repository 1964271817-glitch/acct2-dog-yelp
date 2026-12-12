import { mkdirSync, writeFileSync } from "node:fs";

// Candidates considered. The winner (first) wins because: The winner reads like a real review: 4 stars despite a itemised list of failures (cancelled walkies, late dinner, missing slipper), then the turn that explains the rating - he sobbed into my fur at 3am. The loyalty under the complaint is the joke and the heart.
//
// Iteration 2: v1 listed only two grievances. The rewrite adds the still-missing left slipper, a detail only this household could have, so the 4-star verdict feels earned rather than stock; validation was hardened at the same time.
const candidates: string[] = [
  "4/5 stars: walkies cancelled for rain that never came, dinner 40 minutes late, left slipper still missing, yet he sobbed into my fur at 3am - terrible service, would never leave.",
  "5/5 stars: he drops toast crusts 'by accident' every morning and pretends not to see me; best restaurant on the street.",
  "3/5 stars: belly rubs stop the second his phone buzzes, but he carries me over puddles like I pay rent.",
  "2/5 stars: bath without warning, vet by ambush, yet somehow his lap is still the warmest seat in the house.",
];

// The gate allows one line of at most 199 characters. Length alone
// is not enough: a stray newline, leading/trailing whitespace or doubled
// spaces would slip past a length check and break the one-line format,
// so reject each explicitly. Every candidate is validated, not just the
// winner, so reordering can never promote an invalid line.
function validateEntry(entry: string, label: string): void {
  if (entry.length < 1 || entry.length > 199) {
    throw new Error(`${label} must be 1-199 characters, got ${entry.length}`);
  }
  if (entry !== entry.trim()) {
    throw new Error(`${label} must not have leading or trailing whitespace`);
  }
  if (/[\r\n\t]/.test(entry)) {
    throw new Error(`${label} must be a single line (no newline or tab)`);
  }
  if (/ {2,}/.test(entry)) {
    throw new Error(`${label} must not contain doubled spaces`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

if (new Set(candidates).size !== candidates.length) {
  throw new Error("Candidates must be unique");
}

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
