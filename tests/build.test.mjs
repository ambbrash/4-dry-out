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
 assert.equal((html.match(/type="submit" disabled/g)||[]).length,3);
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

test('preview SEO metadata contains verified business facts and canonical URL',()=>{
  assert.match(html, /rel="canonical" href="https:\/\/4dryout\.com\/"/);
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.equal(schema.name,'4 Dry Out');
  assert.equal(schema.email,'info@4dryout.com');
  assert.equal(schema.address,undefined);
  assert.equal(schema.aggregateRating,undefined);
});

test('key color combinations exceed WCAG AA text contrast',()=>{
  const lum=hex=>{
    const rgb=hex.match(/\w\w/g).map(s=>parseInt(s,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
    return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
  };
  for(const [fg,bg] of [['ffffff','b74220'],['ffffff','000054'],['d0d1df','09092b'],['50566a','f7f7f4'],['ff9b79','09092b'],['d0d1df','10106a'],['50566a','ffffff'],['b74220','f7f7f4'],['d65a2d','09092b'],['000054','eef0f8'],['50566a','eef0f8']]){
    const l=[lum(fg),lum(bg)].sort((a,b)=>b-a);
    assert.ok((l[0]+.05)/(l[1]+.05)>=4.5,fg+' / '+bg);
  }
});
test('CSS includes mobile-first responsive breakpoints and accessibility safeguards',async()=>{
  const css=await read('src/assets/styles/site.css');
  for(const token of ['min-width:560px','min-width:780px','min-width:1024px','prefers-reduced-motion:reduce',':focus-visible','min-height:48px','[hidden]']) assert.ok(css.includes(token),token);
  assert.doesNotMatch(css,/@import|url\(["']?https?:/);
});

test('review refinements keep three services, accessible map embed and approved testimonial content',()=>{
  assert.equal((html.match(/class="service-card"/g)||[]).length,3);
  assert.match(html,/class="territory-map" title="Interactive map/);
  assert.match(html,/regional, not a service boundary/);
  for(const name of ["Jeniffer Smith","Pamela Duncan","Steve Tailor"]) assert.ok(html.includes(name));
  assert.equal((html.match(/aria-label="Rated 5 out of 5"/g)||[]).length,3);
  assert.match(html,/Rate us on Google/);
  assert.match(html,/Find us on Yelp/);
});

test('map uses a lazy-loaded regional embed, fallback link and local ZIP checker',()=>{
  assert.match(html,/<iframe class="territory-map"[^>]*loading="lazy"[^>]*src="https:\/\/www\.openstreetmap\.org\/export\/embed\.html/);
  assert.match(html,/OpenStreetMap contributors/);
  assert.match(html,/Open Google Maps/);
  assert.match(html,/We respond within the hour\./);
  assert.match(html,/id="coverage-form"/);
  for(const label of ['Get water removal','Get drying help','Explore disinfection']) assert.ok(html.includes(label));
});

test('hero has a compact, labeled inspection form and responsive photo background',async()=>{
  assert.match(html,/<div class="inspection-card" id="inspection"/);
  assert.match(html,/id="inspection-form"/);
  assert.match(html,/>Continue<\/button>/);
  for(const id of ['inspection-name','inspection-zip','inspection-service']) assert.ok(html.includes('for="'+id+'"'));
  const css=await read('src/assets/styles/site.css');
  assert.match(css,/is-overlay:not\(\.is-stuck\)/);
  assert.match(css,/is-overlay\.is-stuck/);
  assert.match(css,/flood-720\.webp/);
  assert.match(css,/flood-1320\.webp/);
  assert.match(css,/prefers-reduced-motion:no-preference.*background-attachment:fixed/);
});

test('contact section uses a navy background and contrasting light form',async()=>{
  const css=await read('src/assets/styles/site.css');
  assert.match(css,/\.contact-section\{background:var\(--navy\);color:white\}/);
  assert.match(css,/\.request-main\{[^}]*background:white;color:var\(--ink\)/);
  assert.match(css,/\.contact-sidebar\{background:#eef0f8;[^}]*color:var\(--navy\)/);
  assert.match(css,/\.testimonials-section\{background:var\(--paper\);color:var\(--ink\)\}/);
  assert.match(css,/\.hero h1 span\{color:var\(--logo-orange\)\}/);
  assert.doesNotMatch(css,/\.site-header\{[^}]*border-bottom/);
  assert.equal((html.match(/Get Help Now/g)||[]).length,2);
  assert.ok(css.includes(".contact-section .section-heading,.request-grid{grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:clamp(1.5rem,3vw,2.3rem)}"));
  assert.ok(css.includes(".contact-section .section-heading>p{max-width:none}"));
  assert.match(html,/Check rental availability/);
});


test('all form fields have non-shifting hover and keyboard focus feedback',async()=>{
  const css=await read('src/assets/styles/site.css');
  assert.ok(css.includes('@media(hover:hover)'));
  assert.ok(css.includes(':is(input,select,textarea):not(:disabled):hover'));
  assert.ok(css.includes(':is(input,select,textarea):not(:disabled):focus'));
  assert.ok(css.includes('.inspection-card:hover,.request-main:hover'));
  assert.ok(css.includes('input:focus-visible,select:focus-visible,textarea:focus-visible'));
});
