import input from "./input.js";
import inputSample from "./inputSample.js";

const inputArray = input.split("\n");
const inputArrayTest = inputSample.split("\n");

const parse = (input) => {
  let trees = new Set();
  input.map((row, y) =>
    row.split("").forEach((tile, x) => {
      if (tile == "#") trees.add(`${x},${y}`);
    }),
  );
  return [trees, input[0].length, input.length];
};

export function partOne(isTest) {
  const data = isTest ? inputArrayTest : inputArray;

  const [trees, width, height] = parse(data);
  let sqCount = 0;
  for (let tree of trees) {
    const [x, y] = tree.split(",").map(Number);
    for (let i = 1; i < width - x && i < height - y; i++) {
      if (
        trees.has(`${x + i},${y + i}`) &&
        trees.has(`${x},${y + i}`) &&
        trees.has(`${x + i},${y}`)
      )
        sqCount++;
    }
  }
  return sqCount;
}

export function partTwo(isTest) {
  const data = isTest ? inputArrayTest : inputArray;

  const [trees, width, height] = parse(data);
  let sqCount = 0;
  for (let tree of trees) {
    const [x, y] = tree.split(",").map(Number);
    for (let _tree of trees) {
      const [_x, _y] = _tree.split(",").map(Number);
      if (_x >= x && _y > y) {
        const xOffset = (_y - y - (_x - x)) / 2;
        const yOffset = (_y - y + (_x - x)) / 2;
        if (
          trees.has(`${x - xOffset},${y + yOffset}`) &&
          trees.has(`${_x + xOffset},${_y - yOffset}`)
        )
          sqCount++;
      }
    }
  }
  return sqCount;
}

console.log("Part 1: " + partOne());
console.log("Part 2: " + partTwo());
