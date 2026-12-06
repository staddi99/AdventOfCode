import input from "./input.js";
import inputSample from "./inputSample.js";

const inputArray = input.split("");
const inputArrayTest = inputSample.split("");

const way = "roygbv";

export function partOne(isTest) {
  const data = isTest ? inputArrayTest : inputArray;
  let currentPos = "r";
  let moves = 0;

  data.forEach((inst) => {
    let nextPos = way.indexOf(inst) - way.indexOf(currentPos);

    moves += nextPos <= 0 ? nextPos + 6 : nextPos;
    currentPos = inst;
  });

  return moves;
}

export function partTwo(isTest) {
  const data = isTest ? inputArrayTest : inputArray;
  let currentPos = "r";
  let moves = 0;
  let newInst = [];

  var map = data.reduce(function (prev, cur) {
    prev[cur] = (prev[cur] || 0) + 1;
    return prev;
  }, {});

  for (let index = 0; index < map["r"]; index++) {
    newInst.push("r");
  }
  for (let index = 0; index < map["v"]; index++) {
    newInst.push("v");
  }
  for (let index = 0; index < map["b"]; index++) {
    newInst.push("b");
  }
  for (let index = 0; index < map["g"]; index++) {
    newInst.push("g");
  }
  for (let index = 0; index < map["y"]; index++) {
    newInst.push("y");
  }
  for (let index = 0; index < map["o"]; index++) {
    newInst.push("o");
  }

  newInst.forEach((inst) => {
    let nextPos = way.indexOf(inst) - way.indexOf(currentPos);

    moves += nextPos <= 0 ? nextPos + 6 : nextPos;
    currentPos = inst;
  });

  return moves;
}

console.log("Part 1: " + partOne());
console.log("Part 2: " + partTwo());
