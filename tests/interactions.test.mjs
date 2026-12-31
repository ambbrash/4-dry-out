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
  }
  addEventListener(name, handler) { this.events[name] = handler; }
  fire(name, extras={}) {
    const event={prevented:false,preventDefault(){this.prevented=true;},...extras};
    this.events[name]?.(event);
    return event;
  }
  querySelector() { return this.button; }
  querySelectorAll() { return []; }
  replaceChildren(...children) { this.children = children; }
  removeAttribute(name) { if(name==='data-status') delete this.dataset.status; }
}
function setup() {
  const ids=['coverage-form','coverage-zip','coverage-result','coverage-contact','request-zip','request-service','request-form','reply-method','request-email','request-phone','email-field','phone-field','request-status'];
  const elements=Object.fromEntries(ids.map(id=>[id,new Element()]));
  elements['reply-method'].value='email';
  const service=new Element();
  service.dataset.service='Disinfection';
  const document={
    querySelector:selector=>elements[selector.slice(1)] || null,
    querySelectorAll:selector=>selector==='[data-service]'?[service]:[],
    createElement:()=>new Element(),
  };
  runInNewContext(code,{document,window:{FOUR_DRY_OUT_COVERAGE:coverage}});
  return {elements,service};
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
