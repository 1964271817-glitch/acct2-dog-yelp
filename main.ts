import { mkdirSync, writeFileSync } from "node:fs";

// Why the first line wins, in order of impact:
// 1. 4/5 against a list of failures is the joke: the rating and the
//    evidence disagree, and the reader wants to know why.
// 2. The grievances are household-specific (skipped walkies, late
//    dinner, a squeaky toy confiscated at midnight), so it reads
//    like a review of one home, not dogs-in-general.
// 3. The turn explains the rating: he apologised to the dog first
//    after shouting at the TV. "Flawed landlord, irreplaceable
//    human" lands loyalty as a verdict, not sentimentality.
const candidates: string[] = [
  "4/5 stars: walkies skipped, dinner late, squeaky toy confiscated at midnight, yet he apologised to me first after shouting at the TV - flawed landlord, irreplaceable human.",
  "5/5 stars: he pretends toast crusts fall by accident, then checks I found them; five-star service, terrible acting.",
  "3/5 stars: belly rubs end when his phone lights up, but he still carries me past every puddle like royalty.",
  "2/5 stars: surprise bath, surprise vet, same lap afterwards - I have filed complaints and renewed the lease.",
];

const MAX_LENGTH = 199;

// One line, at most 199 characters. Every candidate is checked, not
// just the winner, so a future reorder can never promote a bad line.
function validateEntry(entry: string, label: string): void {
  const problems: string[] = [];
  if (entry.length < 1 || entry.length > MAX_LENGTH) {
    problems.push(`length ${entry.length} is outside 1-${MAX_LENGTH}`);
  }
  if (entry !== entry.trim()) problems.push("leading/trailing whitespace");
  if (/[\r\n\t]/.test(entry)) problems.push("contains newline or tab");
  if (/ {2,}/.test(entry)) problems.push("contains doubled spaces");
  // Iteration: hardened after the rewrite - a review line must end
  // as a finished sentence and stay plain ASCII, so smart quotes or
  // a truncated paste can never reach /output/entry.txt unnoticed.
  if (!entry.endsWith(".")) problems.push("must end with a period");
  if (/[^\x20-\x7e]/.test(entry)) problems.push("must be printable ASCII");
  if (problems.length > 0) {
    throw new Error(`${label} invalid: ${problems.join("; ")}`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

if (new Set(candidates).size !== candidates.length) {
  throw new Error("Candidates must be unique");
}

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
