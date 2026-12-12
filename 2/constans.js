/**
 * Robbot configured pattern.
 * @constant
 * @type {Array<string>}
 */
export const pattern = ["r", "o", "y", "g", "b", "v"]

/**
 * Distances betwin robot positions
 *
 * @constant
 * @type {Object<string|Object<string|number>>}
 */
export const getDistances = pattern.reduce((steps, startLetter, startIndex, waypoint) => {
  steps[startLetter] = {}
  waypoint.forEach((endLetter, endIndex) => {
    let distance = 0;
    if (endIndex <= startIndex) distance = (waypoint.length - ( startIndex - endIndex ));
    else distance = endIndex - startIndex;
    steps[startLetter][endLetter] = distance;
  })

  return steps;
}, {})
