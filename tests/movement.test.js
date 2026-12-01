import test from 'node:test';
import assert from 'node:assert/strict';
import { movePosition } from '../www/movement.js';
test('movimento respeita limites e paredes e permite deslizar',()=>{
  assert.deepEqual(movePosition({x:50,y:80},100,100),{x:95,y:90});
  assert.deepEqual(movePosition({x:20,y:29},0,-3),{x:20,y:29});
  assert.deepEqual(movePosition({x:33,y:22},-2,5),{x:33,y:27});
  assert.deepEqual(movePosition({x:50,y:50},-4,-4),{x:46,y:46});
});
