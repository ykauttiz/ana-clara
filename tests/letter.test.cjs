const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const read=f=>fs.readFileSync(f,'utf8');
test('a carta continua legível sem scripts',()=>{
 const page=read('index.html');
 assert.equal(page.match(/<section>/g).length,9);
 assert.ok(page.includes('2026-12-11T11:09:31-03:00'));
 assert.doesNotMatch(page,/https?:|_arquivo|iframe|\.private\./);
 assert.match(read('_config.yml'),/ - _arquivo/);
});
test('as rotas antigas apontam para a despedida',()=>{
 for(const s of ['404','atlas','arcade'])assert.match(read(s+'.html'),/url=\/ana-clara\//);
});
