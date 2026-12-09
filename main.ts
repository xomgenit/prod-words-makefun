// Famous last words: confidence first, duplicate charges second.
import { mkdirSync, writeFileSync } from "node:fs";

const setup = "I fixed the timeout by retrying payments forever;";
const twist = "prod will either succeed once or succeed several times.";
const entry = `${setup} ${twist}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
console.log(`characters: ${entry.length}`);
