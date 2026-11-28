const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../scripts/shared/core.js");
test("storage handles invalid JSON and denied access", () => {
  assert.equal(core.read("x", 4, {getItem: () => "broken"}), 4);
  assert.equal(core.write("x", 1, {setItem: () => {throw Error("denied")}}), false);
  assert.equal(core.remove("x", {removeItem: () => {throw Error("denied")}}), false);
});
test("storage round trip", () => {
  const map = new Map();
  const storage = {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
  assert.equal(core.write("x", {done:[1,2]}, storage),true);
  assert.deepEqual(core.read("x",null,storage),{done:[1,2]});
  assert.equal(core.remove("x",storage),true);
  assert.equal(core.read("x",null,storage),null);
});
test("IDs are unique and in bounds", () => assert.deepEqual(core.validIds([0,1,1,-1,16,"2",1.5],16),[0,1]));
test("search is accent insensitive", () => assert.equal(core.normalize("Constelação"),"constelacao"));
test("next light never repeats", () => {
  for(let current=0;current<12;current++) for(const r of [0,.2,.5,.999999]) {
    const next=core.nextIndex(current,12,()=>r);assert.notEqual(next,current);assert.ok(next>=0&&next<12);
  }
});
test("grid respects bounds, row edges and obstacles", () => {
  assert.equal(core.gridMove(3,1,4,4),3);
  assert.equal(core.gridMove(0,-4,4,4),0);
  assert.equal(core.gridMove(0,1,4,4,[1]),0);
  assert.equal(core.gridMove(0,4,4,4),4);
});
test("adjacency excludes diagonals and wrapped rows", () => {
  assert.equal(core.adjacent(2,3,3),false);
  assert.equal(core.adjacent(0,4,3),false);
  assert.equal(core.adjacent(0,3,3),true);
});
test("adaptive canvas budgets", () => {
  assert.deepEqual(core.atlasQuality("low",800,3),{particles:24,dpr:1});
  assert.deepEqual(core.atlasQuality("auto",320,3),{particles:45,dpr:2});
  assert.deepEqual(core.atlasQuality("auto",700,1.5),{particles:80,dpr:1.5});
  assert.deepEqual(core.atlasQuality("high",700,3),{particles:110,dpr:2});
});
