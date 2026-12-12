import { pattern, getDistances } from "./constans.js";

/**
 * calculate how many steps a robot
 * makes by follwoing each destination distance
 *
 * @param {string[]} instructions - Array of robot instruction.
 * @returns {number} The steps made by the robot.
 */
const getOrderedSteps = (instructions) => {
  let curentPosition = "r"
  let distances = getDistances;

  return instructions.split("\n")[0].split("").reduce((steps, position) => {
    steps += distances[curentPosition][position];
    curentPosition = position;
    return steps;
  }, 0)
}

/**
 * calculate the maximum steps a robot
 * can makes by follwoing only waypoinst
 * from instructions
 *
 * @param {string[]} instructions - Array of robot instruction.
 * @returns {number} The steps made by the robot.
 */
const getRearangedSteps = (instructions) => {
  let curentPosition = "r"
  let distances = getDistances;
  let result = 0;

  const stepsFreq = instructions.split("\n")[0].split("").reduce((freq, position) => {
    freq[position] = (freq[position] ?? 0) + 1
    return freq;
  }, {})

  if (Object.keys(stepsFreq).includes("r")) result += distances["r"]["r"] * stepsFreq["r"];
  for (let i = pattern.length - 1; i >= 1; i--) {
    const position = pattern[i];
    if (Object.keys(stepsFreq).includes(position)) {
      result += distances[curentPosition][position];
      result += pattern.length * (stepsFreq[position] - 1)
      curentPosition = position;
    }
  }

  return result;
}

/**
 * Map of type of steps to how to calculate them.
 * @type {Object.<string, Function>}
 */
const stepType = {
  "o": getOrderedSteps,
  "r": getRearangedSteps
}

/**
 * calculate how many steps a robot
 * makes based on wanted behavior
 *
 * @param {string[]} instructions - Array of robot instruction.
 * @param {Object} options - Configuration options.
 * @param {number|string} options.type - the type of behavior o(order) r(rearange).
 * @throws {Error} If type is type is set and is not part of stepType map.
 * @returns {number} The steps made by the robot.
 */
export const getSteps = (instructions, { type = "o" }) => {
  if (!Object.keys(stepType).includes(type)) throw new Error("type can be orderd(o) or rearange(r)")
  return stepType[type](instructions)
}
