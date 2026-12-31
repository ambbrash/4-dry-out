import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const root = fileURLToPath(new URL('..', import.meta.url));
execFileSync(process.execPath,['src/build.mjs'],{cwd:root});
const read = (path) => readFile(resolve(root,path),'utf8');
const html = await read('dist/index.html');

test('preview is blocked from indexing and no live form endpoint exists',async()=>{
 assert.match(html, /name="robots" content="noindex,nofollow"/);
 assert.match(await read('dist/robots.txt'), /Disallow: \//);
 assert.equal(/<form[^>]+action=/.test(html),false);
 assert.equal((html.match(/type="submit" disabled/g)||[]).length,2);
});
test('one H1, title, description and landmarks',()=>{
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 for(const token of ['<title>','name="description"','<main id="main"','<header','<footer','Skip to content']) assert.ok(html.includes(token), token);
});
test('all internal anchor links resolve',()=>{
 const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id),id);
});
test('exact ZIP classification counts and examples',async()=>{
 const coverage=JSON.parse(await read('src/data/coverage.json'));
 assert.equal(Object.keys(coverage).length,136);
 assert.equal(Object.values(coverage).filter(s=>s==='usual').length,113);
 assert.equal(Object.values(coverage).filter(s=>s==='extended').length,23);
 assert.equal(coverage['45030'],'usual');assert.equal(coverage['45014'],'extended');assert.equal(coverage['45069'],undefined);
 assert.ok(Object.keys(coverage).every(z=>/^\d{5}$/.test(z)));
});
test('all local assets referenced by HTML exist',async()=>{
 const refs=[...html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)].map(m=>m[1]);
 for(const ref of refs) assert.ok((await stat(resolve(root,'dist',ref))).isFile(),ref);
});
test('no third-party scripts, contact channels correct',()=>{
 assert.equal(/<script[^>]+src="https?:/.test(html),false);
 assert.match(html,/sms:\+18125124960/);
 assert.match(html,/tel:\+18125124960/);
 assert.match(html,/mailto:info@4dryout\.com/);
});
test('all visible input controls have labels',()=>{
 for(const [,id] of html.matchAll(/<(?:input|select|textarea)\b[^>]*\bid="([^"]+)"/g)) assert.ok(html.includes('for="'+id+'"'),id);
});
