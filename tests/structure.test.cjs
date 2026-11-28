const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const pages = {"index.html":"home", "arcade.html":"arcade", "atlas.html":"atlas"};
for (const [file, page] of Object.entries(pages)) {
  test(file + " loads shared design, page CSS and existing scripts", () => {
    const html = fs.readFileSync(path.join(root,file),"utf8");
    assert.ok(html.includes('href="styles/base.css"'));
    assert.ok(html.includes('href="styles/'+page+'.css"'));
    assert.ok(html.includes('src="scripts/shared/core.js"'));
    assert.ok(html.includes('src="scripts/shared/motion.js"'));
    assert.equal((html.match(/id="motion"/g)||[]).length,1);
    assert.ok(html.indexOf('src="scripts/shared/core.js"') < html.indexOf('src="scripts/'+page+'/index.js"'));
    assert.equal((html.match(/<link rel="stylesheet"/g)||[]).length,2);
    for (const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (/^(?:https?:|#|mailto:)/.test(ref)) continue;
      const target=ref.split("#")[0];
      assert.ok(fs.existsSync(path.join(root,target)),file+": "+ref);
    }
  });
}
test("root contains no obsolete CSS or JS",()=>{
  assert.deepEqual(fs.readdirSync(root).filter(name=>/\.(css|js)$/.test(name)),[]);
});
