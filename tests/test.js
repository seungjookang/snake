const assert = require('assert');

// To make the functions testable, we'll make them pure by passing state in
// and returning the new nextDir, rather than relying on global variables.

// --- Buggy Function (Original) ---
function changeDirection_buggy(state, x, y) {
  const { dir, nextDir } = state;
  if ((x === -dir.x && y === -dir.y) || (x === dir.x && y === dir.y)) {
    return nextDir; // Return original nextDir, as the buggy code does
  }
  return {x, y}; // Return new nextDir
}

// --- Fixed Function ---
function changeDirection_fixed(state, x, y) {
  const { dir, nextDir } = state;
  if (x === -dir.x && y === -dir.y) {
    return nextDir; // Return original nextDir
  }
  return {x, y}; // Return new nextDir
}


// --- Test Suite ---
console.log("--- Running Verification Tests for changeDirection Bug ---");

let testsPassed = 0;
let testsFailed = 0;

function test(name, fn) {
    try {
        fn();
        console.log(`✔ PASSED: ${name}`);
        testsPassed++;
    } catch (error) {
        console.error(`✖ FAILED: ${name}`);
        console.error(error.message);
        testsFailed++;
    }
}

// Test 1: Verify the buggy behavior
test("Buggy function incorrectly ignores valid input", () => {
    // Setup: Snake is moving right, a turn upwards is queued.
    const state = {
        dir: {x: 1, y: 0},
        nextDir: {x: 0, y: -1} // Queued turn is UP
    };

    // Action: User presses right again. The buggy function will ignore this.
    const newNextDir = changeDirection_buggy(state, 1, 0);

    // Assertion: We assert that the queued direction remains UP, demonstrating the bug.
    assert.deepStrictEqual(newNextDir, {x: 0, y: -1}, "The buggy function did not ignore the input as expected.");
});

// Test 2: Verify the fix
test("Fixed function correctly processes valid input", () => {
    // Setup: Same as before.
    const state = {
        dir: {x: 1, y: 0},
        nextDir: {x: 0, y: -1} // Queued turn is UP
    };

    // Action: User presses right again. The fixed function should process this.
    const newNextDir = changeDirection_fixed(state, 1, 0);

    // Assertion: The queued direction should be updated to RIGHT.
    assert.deepStrictEqual(newNextDir, {x: 1, y: 0}, "The fixed function failed to update the queued direction.");
});

console.log(`\nTest summary: ${testsPassed} passed, ${testsFailed} failed.`);

if (testsFailed > 0) {
    process.exit(1);
}
