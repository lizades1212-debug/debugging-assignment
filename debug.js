// debug.js
// Task: Remove all odd numbers from the array

function cleanDatabase(recordIds) {
  // ✅ Fix 1: Loop backwards to avoid skipping
  for (let i = recordIds.length - 1; i >= 0; i--) {
    // Line by line explanation:
    // recordIds.length - 1 → start at the last index
    // i >= 0 → keep looping until the first element
    // i-- → move backwards one step each loop

    if (recordIds[i] % 2 !== 0) {
      // recordIds[i] % 2 !== 0 → checks if the number is odd
      recordIds.splice(i, 1);
      // splice(i, 1) → removes the odd number at index i
    }
  }
  return recordIds; // returns the cleaned array
}

// ✅ Fix 2: Immutable approach using filter
function cleanDatabaseImmutable(recordIds) {
  // filter → creates a new array with only even numbers
  return recordIds.filter(id => id % 2 === 0);
}

// Test Case
const data = [1, 3, 4, 6, 7, 9, 10];

console.log("Final Array (Fix 1):", cleanDatabase([...data]));
// EXPECTED: [4, 6, 10]

console.log("Final Array (Fix 2):", cleanDatabaseImmutable(data));
// EXPECTED: [4, 6, 10]

/*
========================
Task 2 Explanation
========================

Observation:
- The bug first appeared at index 1 (value = 3).
- After removing 1 at index 0, the array shifted left.
- 3 moved into index 0, but the loop jumped to index 1, skipping it.

Why:
- Removing while looping forward shifts all elements left.
- The loop counter moves on, so the new element at the current index is skipped.
- That’s why the pointer becomes "blind" to the next element.

Fix:
1. Loop backwards when modifying the original array (so shifting doesn’t affect unseen elements).
2. Use an immutable approach: build a new array with only valid items (e.g., filter).
*/
