/*
Receipt printing | independent regression check for https://github.com/tensorpass/aiconnect/pull/2282
Related report: https://github.com/tensorpass/aiconnect/issues/2277

From a ResolveAI checkout with npm ci completed:
  git clone https://github.com/tensorpass/aiconnect.git ../aic-print
  git -C ../aic-print fetch origin pull/2282/head
  git -C ../aic-print checkout --detach e87f5953b39f130eb02971cff33c6d9eaf55f22d
  node print-check.mjs ../aic-print
  git -C ../aic-print checkout --detach 5f693bc9a9d6f1bc7a4135444bee53ab753b9487
  node print-check.mjs ../aic-print

Results from the two pinned source snapshots (screen / print / screen):
Base failed: all four controls and overlays retained their screen display.
PR passed: fab grid/none/grid, popup flex/none/flex, launcher inline-flex/none/inline-flex,
panel flex/none/flex. Inline stayed flex. Full-page stayed flex and is reported separately.
Scope: CSS only. This does not exercise browser pagination, focus, or live React state.
Manual follow-up: open a side panel on a long receipt, type a question without sending,
check each sheet for unobstructed totals, cancel preview and verify the unsent text remains.
AI models
GPT-6: reviewed the sources, wrote the test and documented the results.
*/
// Run from any folder with Node 22+ and jsdom 27+ installed.
// Pass the root of a local AI Connect checkout as the first argument.
import {JSDOM} from 'jsdom';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';

const dir = join(process.argv[2], 'packages/react/src/modules/styles');
const css = ['forms','launchers'].map(name =>
  readFileSync(join(dir, name + '.css'),'utf8')).join('\n');
const {window} = new JSDOM('<!doctype html><style></style><main>Order total: 100</main>');
const doc = window.document;
const sheet = doc.querySelector('style');
sheet.textContent = css;
// jsdom does not provide a print preview. Select only the unconditional
// rules and exact print blocks, preserving source order.
const rules = Array.from(sheet.sheet.cssRules);
const elements = ['fab','popup','launcher','panel','inline','page'].map(name=>{
  const el = doc.createElement('div');
  el.className = 'aic-'+name;
  doc.body.append(el);
  return el;
});
function display(print){
  sheet.textContent = rules.map(r=>r.type===1?r.cssText:
    print && r.media?.mediaText==='print'?
      Array.from(r.cssRules,child=>child.cssText).join('\n'):'').join('\n');
  return elements.map(el=>window.getComputedStyle(el).display);
}
const before = display(false), paper = display(true), after = display(false);
elements.forEach((el,i)=>console.log(el.className,before[i],paper[i],after[i]));
assert(!before.includes('none'));
assert.deepEqual(after,before);
assert.equal(paper[4],before[4]);
assert.deepEqual(paper.slice(0,4),Array(4).fill('none'));
