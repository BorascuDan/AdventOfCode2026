import { getMostCommonProduct } from "./1/solution.js";
import { getSteps } from "./2/solution.js";
import { getSquares } from "./3/solution.js";
import { getInput, parseIdsToArray, parseMapToPositions } from "./utils/utilFunctions.js";

/**
 * Maps each problem number to its corresponding solution function
 * and input parsing function.
 *
 * @type {Object<number, {
 *   solution: Function,
 *   parseInput: Function
 * }>}
 */
const problemToMethod = {
  1: {
    solution: getMostCommonProduct,
    parseInput: parseIdsToArray,
  },
  2: {
    solution: getSteps,
    parseInput: (input) => input,
  },
  3: {
    solution: getSquares,
    parseInput: parseMapToPositions,
  }
};

/**
 * Reads, parses, and solves the specified problem.
 *
 * @async
 * @param {number|string} number - The problem number to solve.
 * @param {Object} options - Optional configuration passed to the solution.
 * @returns {Promise<*>} The result returned by the solution function.
 */
const solve = async (number, options) => {
  const { solution, parseInput } = problemToMethod[number];
  const input = await getInput(number);
  const parsedInput = parseInput(input);

  return solution(parsedInput, options);
};

/**
 * Extracts the problem number and additional command-line arguments.
 *
 * @type {string[]}
 */
const [problemNumber, ...args] = process.argv.slice(2);

/**
 * Validates that command-line arguments are provided as key-value pairs.
 */
if (args.length % 2 !== 0) {
  throw new Error("You have to provide an even number of args");
}

/**
 * Builds an options object from command-line key-value pairs.
 *
 * @type {Object<string, string>}
 */
let options = {};

for (let i = 0; i < args.length; i += 2) {
  const variable = args[i];
  const value = args[i + 1];

  options[variable] = value;
}

/**
 * Executes the selected problem and logs the result.
 *
 * @type {*}
 */
const result = await solve(problemNumber, options);

console.log({ result });
