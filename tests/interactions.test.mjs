import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const code = await readFile(new URL('../src/assets/scripts/site.js', import.meta.url), 'utf8');
const coverage = JSON.parse(await readFile(new URL('../src/data/coverage.json', import.meta.url), 'utf8'));

// Minimal DOM contract harness; not a replacement for browser layout/AT tests.
class Element {
  constructor() {
    this.events = {};
    this.dataset = {};
    this.value = '';
    this.hidden = false;
    this.disabled = true;
    this.textContent = '';
    this.children = [];
    this.button = {disabled:true};
    const classes=new Set();
    this.classList={add:c=>classes.add(c),contains:c=>classes.has(c),toggle:(c,v)=>v?classes.add(c):classes.delete(c)};
  }
  addEventListener(name, handler) { this.events[name] = handler; }
  fire(name, extras={}) {
    const event={prevented:false,preventDefault(){this.prevented=true;},...extras};
    event.completion=this.events[name]?.(event);
    return event;
  }
  querySelector() { return this.button; }
  querySelectorAll() { return []; }
  replaceChildren(...children) { this.children = children; }
  hasAttribute(name) { return name === 'data-home-hero'; }
  setAttribute(name,value) { this[name]=value; }
  focus() { this.focused=true; }
  removeAttribute(name) { if(name==='data-status') delete this.dataset.status; }
}
function setup(search = "", fetchImpl = async () => {throw Error("Unexpected request");}, previewOnly = true) {
  const ids=['coverage-form','coverage-zip','coverage-result','coverage-contact','request-zip','request-service','request-form','reply-method','request-email','request-phone','email-field','phone-field','request-status','inspection-form','inspection-name','inspection-zip','inspection-service','request-name','site-header','utility'];
  const elements=Object.fromEntries(ids.map(id=>[id,new Element()]));
  elements['reply-method'].value='email';
  const service=new Element();
  service.dataset.service='Disinfection';
  const document={
    querySelector:selector=>elements[selector.slice(1)] || null,
    querySelectorAll:selector=>selector==='[data-service]'?[service]:[],
    createElement:()=>new Element(),
  };
  const window={location:{search},FOUR_DRY_OUT_COVERAGE:coverage,scrollY:0,events:{},addEventListener(n,h){this.events[n]=h;}};
  elements.utility.offsetHeight=48;
  const form=elements["request-form"];
  form.dataset.previewOnly=String(previewOnly);
  form.action="https://formspree.io/f/mgayqdla";
  form.reset=()=>{form.resetCalled=true;elements["reply-method"].value="email";};
  runInNewContext(code,{document,window,URLSearchParams,fetch:fetchImpl,FormData:class {constructor(el){this.form=el;}}});
  return {elements,service,window};
}
test('coverage form returns three truthful outcomes and passes ZIP to the request',()=>{
  const {elements:e}=setup();
  assert.equal(e['coverage-form'].button.disabled,false);
  for(const [zip,status] of [['45030','usual'],['45014','extended'],['45069','unknown']]){
    e['coverage-zip'].value=zip;
    assert.equal(e['coverage-form'].fire('submit').prevented,true);
    assert.equal(e['coverage-result'].dataset.status,status);
    assert.ok(e['coverage-result'].children[0].textContent);
    assert.equal(e['coverage-contact'].hidden,false);
    assert.equal(e['request-zip'].value,zip);
  }
  e['coverage-zip'].fire('input');
  assert.equal(e['coverage-result'].children.length,0);
  assert.equal(e['coverage-contact'].hidden,true);
  e['coverage-zip'].value='123';
  e['coverage-form'].fire('submit');
  assert.equal(e['coverage-result'].children.length,0);
});
test('service selection fills the correct request option',()=>{
  const {elements:e,service}=setup();
  service.fire('click');
  assert.equal(e['request-service'].value,'Disinfection');
});
test('reply preference exposes and requires the appropriate contact field',()=>{
  const {elements:e}=setup();
  assert.equal(e['request-email'].required,true);
  assert.equal(e['request-phone'].disabled,true);
  for(const method of ['text','callback']){
    e['reply-method'].value=method;
    e['reply-method'].fire('change');
    assert.equal(e['email-field'].hidden,true);
    assert.equal(e['phone-field'].hidden,false);
    assert.equal(e['request-email'].disabled,true);
    assert.equal(e['request-phone'].required,true);
  }
  e['reply-method'].value='email';
  e['reply-method'].fire('change');
  assert.equal(e['request-email'].required,true);
  assert.equal(e['request-phone'].disabled,true);
});
test('demo request never sends a message and states preview-only outcome',()=>{
  const {elements:e}=setup();
  assert.equal(e['request-form'].button.disabled,false);
  assert.equal(e['request-form'].fire('submit').prevented,true);
  assert.match(e['request-status'].textContent,/No message was sent/);
  e['request-form'].fire('input');
  assert.equal(e['request-status'].textContent,'');
});

test('hero inspection step transfers valid data into full contact request without sending',()=>{
  const {elements:e}=setup();
  assert.equal(e['inspection-form'].button.disabled,false);
  e['inspection-name'].value='Example Person';
  e['inspection-zip'].value='123';
  e['inspection-form'].fire('submit');
  assert.equal(e['request-name'].value,'');
  e['inspection-zip'].value='45014';
  e['inspection-service'].value='Water extraction';
  assert.equal(e['inspection-form'].fire('submit').prevented,true);
  assert.equal(e['request-name'].value,'Example Person');
  assert.equal(e['request-zip'].value,'45014');
  assert.equal(e['request-service'].value,'Water extraction');
  assert.equal(e['request-name'].focused,true);
});
test('header changes from transparent overlay to solid sticky state after scrolling',()=>{
  const {elements:e,window}=setup();
  assert.equal(e['site-header'].classList.contains('is-overlay'),true);
  assert.equal(e['site-header'].classList.contains('is-stuck'),false);
  window.scrollY=50;window.events.scroll();
  assert.equal(e['site-header'].classList.contains('is-stuck'),true);
  window.scrollY=0;window.events.scroll();
  assert.equal(e['site-header'].classList.contains('is-stuck'),false);
});

test('contact page accepts only known service selections in its URL',()=>{
  assert.equal(setup('?service=Equipment%20rental').elements['request-service'].value,'Equipment rental');
  assert.equal(setup('?service=Disinfection').elements['request-service'].value,'Disinfection');
  assert.equal(setup('?service=unexpected').elements['request-service'].value,'');
});

test('live contact sends one POST, reports acceptance and resets only after success', async()=>{
  let calls=0, resolve;
  const {elements:e}=setup('',(url,options)=>{
    calls++;
    assert.equal(url,'https://formspree.io/f/mgayqdla');
    assert.equal(options.method,'POST');
    assert.equal(options.headers.Accept,'application/json');
    assert.equal(options.body.form,e['request-form']);
    return new Promise(r=>{resolve=r;});
  },false);
  const form=e['request-form'];
  const first=form.fire('submit');
  assert.equal(form.button.disabled,true);
  form.fire('submit');
  assert.equal(calls,1);
  resolve({ok:true});
  await first.completion;
  assert.equal(form.button.disabled,false);
  assert.equal(form.resetCalled,true);
  assert.match(e['request-status'].textContent,/Message sent/);
});
test('live contact preserves form details after provider rejection or network failure',async()=>{
  for(const send of [async()=>({ok:false}),async()=>{throw new Error('offline');}]){
    const {elements:e}=setup('',send,false);
    const form=e['request-form'];
    await form.fire('submit').completion;
    assert.equal(form.resetCalled,undefined);
    assert.equal(form.button.disabled,false);
    assert.match(e['request-status'].textContent,/couldn’t send/);
  }
});
