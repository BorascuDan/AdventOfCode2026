import { adventOfCodeUrl } from "./constants.js";

/**
 * Fetches the puzzle input for a given Advent of Code day.
 *
 * Uses the session cookie stored in the SESSION environment variable
 * to authenticate the request.
 *
 * @async
 * @param {number|string} day - The Advent of Code day number.
 * @returns {Promise<string>} The puzzle input as plain text.
 * @throws {Error} If the request fails or the server returns a non-OK status.
 */
export const getInput = async (day) => {
  const url = adventOfCodeUrl(day);

  try {
    const response = await fetch(url, {
      headers: {
        Cookie: `session=${process.env.SESSION}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    return await response.text();
  } catch (error) {
    console.error("Failed to fetch Advent of Code input:", error);
    throw error;
  }
};

/**
 * Parses puzzle input into an array of IDs.
 *
 * Splits the input by newline characters and removes empty entries.
 *
 * @param {string} input - The raw puzzle input.
 * @returns {string[]} An array containing the non-empty input lines.
 */
export const parseIdsToArray = (input) => {
  return input.split("\n").filter((value) => Boolean(value));
};

/**
 * Parses puzzle input into an map.
 *
 * Splits the input by newline characters and removes empty entries.
 * Splits Each element to be one by one
 * @param {string} input - The raw puzzle input.
 * @returns {string[]} An array containing the non-empty input lines.
 */
export const parseMapToPositions = (input) => {
  return parseIdsToArray(input).map((row) => row.split(""));
}
