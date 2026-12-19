/**
 * calculate how many squares are in the forest
 *
 * @param {string[]} map - Array of arrays representing the map of the forest.
 * @returns {number} Number of trees placed in squares.
 */
const getGridSquares = (mapCoordonates) => {
  const [rows, collumns] = [mapCoordonates.length, mapCoordonates[0].length];
  let distances = new Set();
  let validRowsToCollumns = {};
  let result = 0;

  for (let rowNumber = 0; rowNumber < rows; rowNumber++) {
    //init the rows pares map
    validRowsToCollumns[rowNumber] = new Set();
    const row = mapCoordonates[rowNumber];
    let colCoordonates = [];
    for (let colNumber = 0; colNumber < collumns; colNumber++) {
      if (row[colNumber] === ".") continue;
      //going thorugh each previos existing position so that we can see curent distances and if they previosly exists
      colCoordonates.forEach((possition) => {
        const distance = colNumber - possition;
        const key = `${possition}#${colNumber}`;

        validRowsToCollumns[rowNumber].add(key);
        //check if this distance exists at other rows
        if (distances.has(distance)) {
          //get coresponding row by the distance
          const rowToCheck = rowNumber - distance;
          //firstly if row is smaller then 0 it will hit ? so it will return null
          // null gets coericed to false
          // if it exists we also check if that specific row has the key
          if (validRowsToCollumns[rowToCheck]?.has(key)) result += 1;
        }

        distances.add(distance);
      });

      colCoordonates.push(colNumber);
    }

  }

  return result;
}

const getSquaresBasedOnAlignment = {
  grid: getGridSquares,
  diagonal: getDiagonalSquares
}

export const getSquares = (mapCoordonates, { type = "grid" }) => {
  if (!Object.keys(getSquaresBasedOnAlignment).includes(type)) throw new Error("type can be grid or diagonal")
  return getSquaresBasedOnAlignment[type](mapCoordonates)
}
