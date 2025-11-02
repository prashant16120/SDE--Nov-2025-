/**
 * SARALWEB - Software Development Engineer Assignment (Nov 2025)
 * --------------------------------------------------------------
 * Problem: Merge Discontinuous Time Ranges
 *
 * Description:
 *  You are given an array of time ranges representing when a system was active.
 *  Each range is an array [start, end], where start and end are UNIX timestamps in milliseconds.
 *  The ranges may overlap or have small gaps between them.
 *  Your task is to merge overlapping and "nearby" ranges (gaps smaller than or equal to a given threshold)
 *  into single continuous ranges.
 *
 * Requirements:
 *  - Implement the solution in JavaScript as a Node.js module.
 *  - Your solution should be clean, readable, and modular.
 *  - External libraries are NOT required (but you may use them if you wish).
 *  - The input will be provided as a JSON array of time ranges.
 *  - Output should be the merged, sorted, non-overlapping time ranges.
 *
 * Example:
 * ---------
 * Input Ranges: [[0, 10], [12, 15], [17, 25], [27, 35]]
 * Threshold: 3
 * Output: [[0, 35]]
 *
 * Node.js Module Signature:
 * -------------------------
 * /**
 *  * Merges discontinuous time ranges within a given threshold.
 *  * @param {Array<[number, number]>} ranges - Array of [start, end] ranges (unsorted, may overlap)
 *  * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 *  * @returns {Array<[number, number]>} Sorted, non-overlapping merged ranges
 *  * /
 *
 * Submission Guidelines:
 * -----------------------
 * - Save this file as my_module.js
 * - Submit your Node.js module to careers@saralweb.com
 * - Subject: "SDE Assignment - Nov 2025"
 */

const mergeTimeRanges = (ranges, threshold) => {
  // Handle invalid or empty input
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // Step 1: Sort ranges by their start times
  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [currStart, currEnd] = ranges[0];

  // Step 2: Iterate through ranges and merge them based on threshold
  for (let i = 1; i < ranges.length; i++) {
    const [nextStart, nextEnd] = ranges[i];

    // Merge overlapping or nearby ranges
    if (nextStart <= currEnd + threshold) {
      currEnd = Math.max(currEnd, nextEnd);
    } else {
      merged.push([currStart, currEnd]);
      currStart = nextStart;
      currEnd = nextEnd;
    }
  }

  // Step 3: Push the final merged range
  merged.push([currStart, currEnd]);

  return merged;
};

// Export the function as a Node.js module
module.exports = { mergeTimeRanges };
