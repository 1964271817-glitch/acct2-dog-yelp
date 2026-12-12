import { mkdirSync, writeFileSync } from "node:fs";

// Candidates considered. The winner (first) wins because: The winner reads like a real review: 4 stars despite a itemised list of failures (cancelled walkies, late dinner, missing slipper), then the turn that explains the rating - he sobbed into my fur at 3am. The loyalty under the complaint is the joke and the heart.
const candidates: string[] = [
  "4/5 stars: walkies cancelled for rain that never came, dinner 40 minutes late, yet he sobbed into my fur at 3am - terrible service, would never leave.",
  "5/5 stars: he drops toast crusts 'by accident' every morning and pretends not to see me; best restaurant on the street.",
  "3/5 stars: belly rubs stop the second his phone buzzes, but he carries me over puddles like I pay rent.",
  "2/5 stars: bath without warning, vet by ambush, yet somehow his lap is still the warmest seat in the house.",
];

function validateEntry(entry: string, label: string): void {
  if (entry.length < 1 || entry.length > 199) {
    throw new Error(`${label} must be 1-199 characters, got ${entry.length}`);
  }
  if (entry !== entry.trim()) {
    throw new Error(`${label} must not have leading or trailing whitespace`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
