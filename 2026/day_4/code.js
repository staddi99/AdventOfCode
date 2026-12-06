import input from "./input.js";
import inputSample from "./inputSample.js";

const inputArray = input.split("\n");
const inputArrayTest = inputSample.split("\n");

function findPattern(barcode) {
  const len = barcode.length;
  for (let i = 1; i <= len; i++) {
    const arr = Array(i).fill(null);
    let valid = true;
    for (let j = 0; j < len; j++) {
      const char = barcode[j];
      if (char === "?") continue;
      const index = j % i;
      if (arr[index] === null) {
        arr[index] = char;
      } else if (arr[index] !== char) {
        valid = false;
        break;
      }
    }
    if (valid) return i;
  }
}

export function partOne(isTest) {
  const data = isTest ? inputArrayTest : inputArray;

  const input = data.slice(0, -1);

  let sum = 1;
  for (let i = 0; i < input.length; i++) {
    sum += findPattern(input[i]);
  }
  return sum;
}

export function partTwo(isTest) {
  const data = isTest ? inputArrayTest : inputArray;

  const input2 = data.join("");
  return findPattern(input2);
}

console.log("Part 1: " + partOne(false));
console.log("Part 2: " + partTwo());
