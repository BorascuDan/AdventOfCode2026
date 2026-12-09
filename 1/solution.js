import { HEAP } from "../utils/heap.js";

/**
 * Finds the K most common product IDs and returns the product
 * of their values.
 *
 * @param {string[]} ids - Array of product IDs.
 * @param {Object} options - Configuration options.
 * @param {number|string} options.k - Number of most common IDs to retrieve.
 * @param {"min"|"max"} options.type - Heap ordering used to determine which IDs are selected.
 * @returns {number} The product of the selected product IDs.
 * @throws {Error} If k or type is not provided.
 */
export const getMostCommonProduct = (ids, { k, type }) => {
  if (!k || !type) {
    throw new Error("You have to provide how many elements and in which order to be returned");
  }

  const mostCommonIds = mostCommon(ids, Number(k), type);
  return mostCommonIds.reduce((product, value) => product *= Number(value), 1);
};

/**
 * Finds the K most common IDs in an array.
 *
 * Calculates the frequency of each ID and uses a heap to retrieve
 * the IDs with the highest or lowest frequencies, depending on the
 * specified heap type.
 *
 * @param {string[]} ids - Array of IDs to analyze.
 * @param {number} topK - Number of most common IDs to retrieve.
 * @param {"min"|"max"} type - Heap ordering used to select the IDs.
 * @returns {[string, number][]} Array of [ID, frequency] entries.
 */
export const mostCommon = (ids, topK, type) => {
  const idsFreq = ids.reduce((freq, id) => {
    freq[id] = (freq[id] ?? 0) + 1;
    return freq;
  }, {});

  const maxHeap = new HEAP(type);
  Object.entries(idsFreq).forEach((entry) => maxHeap.addValue(entry));

  let mostCommon = [];
  for (let i = 0; i < topK; i++) mostCommon.push(maxHeap.pop());

  return mostCommon;
};
