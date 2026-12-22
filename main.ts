// A custody ruling, delivered before breakfast.
import { writeFileSync, mkdirSync } from "node:fs";

const excuseParts = [
  "My pajamas filed for custody of me",
  "after my jeans called in sick for the third day straight,",
  "and honestly the court ruled in their favor before coffee.",
];
const excuse = excuseParts.join(" ");

if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse is ${excuse.length} characters; the cap is 200`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n");
console.log(excuse);
