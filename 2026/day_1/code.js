import input from "./input.js";
import inputSample from "./inputSample.js";

const inputArray = input.split("\n");
const inputArrayTest = inputSample.split("\n");

export function partOne(isTest) {
  const data = isTest ? inputArrayTest : inputArray;

  var map = data.reduce(function (prev, cur) {
    prev[cur] = (prev[cur] || 0) + 1;
    return prev;
  }, {});

  var count = Object.keys(map).sort(function (a, b) {
    return map[a] - map[b];
  });

  return count.pop() * count.pop() * count.pop();
}

export function partTwo(isTest) {
  const data = isTest ? inputArrayTest : inputArray;

  var map = data.reduce(function (prev, cur) {
    prev[cur] = (prev[cur] || 0) + 1;
    return prev;
  }, {});

  var count = Object.keys(map).sort(function (a, b) {
    return map[b] - map[a];
  });

  return count.pop() * count.pop() * count.pop();
}

console.log("Part 1: " + partOne());
console.log("Part 2: " + partTwo());
