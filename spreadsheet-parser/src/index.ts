import { readFileSync } from "node:fs";

const makeLetterArray = () =>
  new Array(25).fill("").map((_, i) => String.fromCharCode(i + 65));

const resolveReference = (p: string, grid: string[][][], letters: string[]) => {
  const pos = refToIndex(p, letters);
  if (pos) {
    if (pos[0] && pos[1]) {
      return grid[pos[0]]?.[pos[1]];
    }
  }
  return;
};

const refToIndex = (r: string, letters: string[]) => {
  if (letters.includes(r.charAt(0).toUpperCase())) {
    const tokens = r.split("");
    let foundSeparator = false;

    const alpha = [];
    while (!foundSeparator) {
      const char = tokens.shift();
      if (char && letters.includes(char)) {
        alpha.push(char);
      } else {
        if (char) {
          tokens.unshift(char);
        }
        foundSeparator = true;
      }
    }

    return [
      alpha.reduce((p, c, i) => {
        return p + letters.indexOf(c) + i * letters.length;
      }, 0),
      parseInt(tokens.join(""), 10) - 1,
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

const resolveCell = (cell: string[], grid: string[][][]) => {
  const operators = ["+"];

  const stack = [...cell];

  while (stack.length > 1) {
    const a = parseFloat(stack.shift() || "");
    const b = parseFloat(stack.shift() || "");
    const operator = stack.shift() || "";
    console.log({ a, b, operator });

    if (!operators.includes(operator)) {
      return "#ERR";
    }

    let result = NaN;
    switch (operator) {
      case "+":
        result = a + b;
    }

    if (isNaN(result)) {
      return "#ERR";
    }

    stack.unshift(result.toString());
  }

  return stack.pop() || "#ERR";
};

const resolveGrid = (grid: string[][][]) => {};

function parseAndResolveCsv(inputFile: string) {
  const input = readFileSync(inputFile, "utf-8");

  const letters = makeLetterArray();
  const grid = parseInputToGrid(input);

  const resolved = resolveGrid(structuredClone(grid));

  console.log("Input Unresolved Grid:");
  console.log(grid);
  console.log("Output Resolved Grid:");
  console.log(resolved);
}

if (import.meta.main) {
  parseAndResolveCsv("data/test-1-input.csv");
}

export {
  parseInputToGrid,
  refToIndex,
  resolveCell,
  resolveReference,
  resolveGrid,
  parseAndResolveCsv,
};
