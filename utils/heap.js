/**
 * Implements a binary min-heap or max-heap.
 *
 * Each heap element is expected to be a tuple containing a value
 * and a numeric priority/order: [value, order].
 */
export class HEAP {
  /**
   * Creates a new heap.
   *
   * @param {"min"|"max"} type - The type of heap to create.
   * @throws {TypeError} If the type is neither "min" nor "max".
   */
  constructor(type) {
    if (type != "min" && type != "max") throw new TypeError("Type can only be min or max");
    this.type = type;
    this.heap = [];
  }

  /**
   * Compares two heap elements based on their order.
   *
   * @param {[any, number]} first - The first element [value, order].
   * @param {[any, number]} second - The second element [value, order].
   * @returns {boolean} True if the first element has higher priority.
   */
  validate = ([value1, order1], [value2, order2]) => {
    if (this.type === "min") return order1 < order2;
    if (this.type === "max") return order1 > order2;
  };

  /**
   * Adds a new element to the heap and restores the heap property.
   *
   * @param {[any, number]} value - The element to insert, represented as [value, order].
   * @returns {void}
   */
  addValue = (value) => {
    this.heap.push(value);
    this.bubbleUp();
  };

  /**
   * Moves an element upward until the heap property is restored.
   *
   * @param {number} [index=this.heap.length-1] - The index of the element to move.
   * @returns {void}
   */
  bubbleUp = (index = this.heap.length - 1) => {
    if (!index) return;
    const parent = Math.floor(index / 2);
    if (this.validate(this.heap[index], this.heap[parent])) {
      [this.heap[index], this.heap[parent]] = [this.heap[parent], this.heap[index]];
      this.bubbleUp(parent);
    }
  };

  /**
   * Moves an element downward until the heap property is restored.
   *
   * @param {number} [index=0] - The index of the element to move.
   * @returns {void}
   */
  bubbleDown = (index = 0) => {
    const left = index * 2 + 1;
    const right = (index + 1) * 2;
    let child = index;

    if (left < this.heap.length && this.validate(this.heap[left], this.heap[child])) child = left;
    if (right < this.heap.length && this.validate(this.heap[right], this.heap[child])) child = right;

    if (index != child) {
      [this.heap[index], this.heap[child]] = [this.heap[child], this.heap[index]];
      this.bubbleDown(child);
    }
  };

  /**
   * Removes and returns the highest-priority element from the heap.
   *
   * @returns {any|undefined} The value of the removed element, or undefined if empty.
   */
  pop = () => {
    if (this.heap.length === 1) return this.heap.pop();
    const [result, _] = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.bubbleDown();
    return result;
  };
}
