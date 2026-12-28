import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = "/input";
const outputDir = "/output";

const names = readdirSync(inputDir);
let inputName = "";
for (const name of names) {
  if (name.endsWith(".in")) {
    inputName = name;
    break;
  }
}
if (inputName === "" && names.length > 0) {
  inputName = names[0];
}
const outputName = inputName.endsWith(".in")
  ? inputName.slice(0, -3) + ".out"
  : inputName + ".out";

const data = readFileSync(inputDir + "/" + inputName);

const out = Buffer.allocUnsafe(data.length * 2 + 16);
let outPos = 0;
const digitScratch = new Uint8Array(8);
let commas = 0;
let inQuotes = false;
const end = data.length;

for (let i = 0; i < end; i++) {
  const byte = data[i];
  if (byte === 10) {
    let value = commas + 1;
    let digits = 0;
    while (value >= 10) {
      digitScratch[digits++] = 48 + (value % 10);
      value = (value / 10) | 0;
    }
    out[outPos++] = 48 + value;
    while (digits > 0) {
      out[outPos++] = digitScratch[--digits];
    }
    out[outPos++] = 10;
    commas = 0;
    inQuotes = false;
  } else if (byte === 34) {
    if (inQuotes && i + 1 < end && data[i + 1] === 34) {
      i++;
    } else {
      inQuotes = !inQuotes;
    }
  } else if (byte === 44 && !inQuotes) {
    commas++;
  }
}

writeFileSync(outputDir + "/" + outputName, out.subarray(0, outPos));
