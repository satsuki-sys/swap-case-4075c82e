import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const data = readFileSync(input + "/" + name);
for (let index = 0; index < data.length; index++) {
  const code = data[index];
  const isUpper = code >= 65 && code <= 90;
  const isLower = code >= 97 && code <= 122;
  if (isUpper || isLower) {
    data[index] = code ^ 32;
  }
}
writeFileSync(output + "/" + name.replace(".in", ".out"), data);
