import assert from "node:assert/strict";
import { parseLabels } from "../src/lib/labels";
assert.deepEqual(parseLabels('label,data\n"A, B",abc'), [["A, B", "abc"]]);
assert.equal(parseLabels("A,x\n".repeat(200)).length, 200);
for (const bad of ["", "A,", "A,x,y", "A,x\n".repeat(201), 'A,"x'])
  assert.throws(() => parseLabels(bad));
