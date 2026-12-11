const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const read=f=>fs.readFileSync(f,'utf8');
test('a carta continua legível sem scripts',()=>{
 const page=read('index.html');
 assert.equal(page.match(/<section>/g).length,12);
 assert.ok(page.includes('2026-12-11T11:09:31-03:00'));
 assert.doesNotMatch(page,/https?:|_arquivo|iframe|\.private\./);
 assert.match(read('_config.yml'),/ - _arquivo/);
});
test('as rotas antigas apontam para a despedida',()=>{
 for(const s of ['404','atlas','arcade'])assert.match(read(s+'.html'),/url=\/ana-clara\//);
});
test('o intervalo fica congelado entre a escolha e a despedida',()=>{
 const page=read('index.html');
 const dates=Array.from(page.matchAll(/<time datetime="([^"]+)"/g),m=>m[1]);
 assert.deepEqual(dates,['2026-11-26T17:20:22-03:00','2026-12-11T11:09:31-03:00']);
 const s=(Date.parse(dates[1])-Date.parse(dates[0]))/1000;
 const parts=Array.from(page.matchAll(/<b>(\d+)<\/b>/g),m=>Number(m[1]));
 assert.deepEqual(parts,[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]);
 assert.doesNotMatch(read('noite.js'),/Date\.now|setInterval/);
});
