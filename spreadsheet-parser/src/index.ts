import { readFileSync } from "node:fs";

const makeLetterArray = () =>
  new Array(25).fill("").map((_, i) => String.fromCharCode(i + 65));

const resolveReference = (p: string, grid: string[][][]) => {
  const pos = refToIndex(p);
  if (pos) {
    if (pos[0] && pos[1]) {
      return grid[pos[0]]?.[pos[1]];
    }
  }
  return;
};

const refToIndex = (r: string) => {
  if (letters.includes(r.charAt(0).toUpperCase())) {
    const tokens = r.split("");
    let foundSeparator = false;

    const alpha = [];
    while (!foundSeparator) {
      const char = tokens.shift();
      if (char && letters.includes(char)) {
        alpha.push(char);
      } else {
        foundSeparator = true;
      }
    }

    return [
      alpha.reduce((p, c, i) => {
        return p + letters.indexOf(c) + i * letters.length;
      }, 0),
      parseInt(tokens.join(""), 10),
    ];
  }

  return;
};

const parseInputToGrid = (inputCsv: string) => {
  const g = inputCsv.split("\n").reduce(
    (prev, row) => {
      const parsed = row
        .trim()
        .split(",")
        .map((c) => c.trim().split(" "));

      prev.push(parsed);

      return prev;
    },
    [] as string[][][],
  );

  return g;
};

const resolveGrid = (grid: string[][][]) => {};

function main() {
  const input = readFileSync("data/test-1-input.csv", "utf-8");

  const letters = makeLetterArray();
  const grid = parseInputToGrid(input);

  const resolved = resolveGrid(structuredClone(grid));

  console.log("Input Unresolved Grid:");
  console.log(grid);
  console.log("Output Resolved Grid:");
  console.log(resolved);
}

if (import.meta.main) {
  main();
}
