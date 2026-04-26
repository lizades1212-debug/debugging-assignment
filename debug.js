
// Name: Elizabeth Tsegaye Habtemariam
// Debugging Assignment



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
Task 2: Debugging Report
========================

Observation:
- The bug first appeared at index 1 (value = 3).
- After removing 1 at index 0, the array shifted left.
- The value 3 moved into index 0, but the loop advanced to index 1.
- As a result, the new value at index 0 was skipped.

Why:
- When removing items while iterating forward, all subsequent elements shift left.
- The loop counter still increments, so the element that slides into the current index is never checked.
- This makes the pointer "blind" to the next element, causing skipped removals.

Fix:
1. **Loop Backwards (In-Place Modification)**  
   - By iterating from the end of the array to the beginning, index shifts do not affect unseen elements.  
   - Each removal is safe because earlier elements are not yet processed.  

2. **Immutable Approach (New Array)**  
   - Instead of modifying the original array, build a new one containing only valid items.  
   - Using `filter` ensures every element is evaluated independently, avoiding index drift.  

Conclusion:
- The bug was caused by index drift during forward iteration with `splice`.  
- Debugging in VS Code confirmed the skipped element at index 1.  
- Both fixes (backwards loop and immutable filter) resolve the issue and produce the expected result `[4, 6, 10]`.
*/
