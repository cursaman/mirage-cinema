const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
const {runInNewContext}=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../lib/movies.ts'),'utf8');
const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const context={exports:{}};
runInNewContext(code,context);
const movies=JSON.parse(JSON.stringify(context.exports.movies));

test('exactly 100 distinct films have permanent ranks 1 through 100',()=>{
 assert.equal(movies.length,100);
 assert.equal(new Set(movies.map(m=>m.id)).size,100);
 assert.equal(new Set(movies.map(m=>`${m.title}:${m.year}`)).size,100);
 assert.deepEqual(movies.map(m=>m.rank),Array.from({length:100},(_,i)=>i+1));
 assert(movies.every(m=>m.kind==='영화'));
});
test('every ranked movie has usable editorial and reference metadata',()=>{
 for(const movie of movies){
  for(const key of ['title','original','director','cast','synopsis','reason','duration'])assert(movie[key]?.trim(),`${movie.id}: ${key}`);
  assert(Number.isInteger(movie.year)&&movie.year>=1960&&movie.year<=2026,movie.id);
  assert(movie.genres.length>0&&movie.mood.length>0,movie.id);
  assert(['국내','해외'].includes(movie.region));
  assert.equal(new URL(movie.source).protocol,'https:');
  assert.equal(new URL(movie.image).protocol,'https:');
  assert(!movie.image.includes('unsplash'),`${movie.id}: a real film poster is required`);
 }
});
test('CSV export contains the same full order without gaps or duplicate rows',()=>{
 const csv=fs.readFileSync(path.join(__dirname,'../public/mirage-top100.csv'),'utf8').replace(/^\uFEFF/,'');
 const rows=csv.trim().split(/\r?\n/);
 assert.equal(rows.length,101);
 movies.forEach((m,index)=>assert(rows[index+1].startsWith(`${m.rank},${m.title},`),m.id));
});
