import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {resolve} from 'node:path';
test('published root opens potato with resolvable assets',async()=>{
 const html=await readFile('dist/index.html','utf8');assert.match(html,/<title>Potato Plant Digital Twin/);
 for(const m of html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g))await access(resolve('dist',m[1].split('?')[0]));
 const app=await readFile('dist/app.mjs','utf8');
 for(const m of app.matchAll(/from '(\.\/[^']+)'/g))await access(resolve('dist',m[1].split('?')[0]));
 assert.doesNotMatch(app,/Open original OIA suite/);assert.match(app,/spatial\.mjs\?v=[a-f0-9]{12}/);
});
test('production analysis returns to the plant and the classic workshop', async () => {
  const page = await readFile('dist/workshop/production/index.html', 'utf8');
  const links = [...page.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)];
  const root = new URL('https://example.test/open-industrial-automation/');
  const base = new URL('workshop/production/index.html', root);
  for (const [label, target] of [
    ['Reference plant', 'index.html#plant'],
    ['Engineering workshop', 'workshop/classic.html'],
  ]) {
    const link = links.find(([, , text]) => text === label);
    assert.ok(link, label);
    const url = new URL(link[1], base);
    assert.equal(url.href, new URL(target, root).href);
    await access(resolve('dist', url.pathname.slice(root.pathname.length)));
  }
});

test('retired application and installers are absent; old bookmarks redirect',async()=>{
 for(const path of ['web','desktop','dist/model.json','dist/suite/model.json','.github/workflows/desktop.yml','.github/workflows/release.yml'])await assert.rejects(access(path));
 for(const path of ['potato','suite','products/operations','suite/products/operations','demo','studio'])assert.match(await readFile(`dist/${path}/index.html`,'utf8'),/http-equiv="refresh".*potato-systems-10#plant/);
 assert.match(await readFile('dist/suite/sw.js','utf8'),/client.navigate/);
});
test('delivery has cache migration and live browser gates',async()=>{
 for(const path of ['ci.yml','pages.yml']){const workflow=await readFile('.github/workflows/'+path,'utf8');assert.match(workflow,/test:migration/);assert.match(workflow,/test:simulation-ui/);assert.doesNotMatch(workflow,/test:web|test:products|desktop:verify/);}
});

test('spatial viewer dependencies resolve without external CDNs',async()=>{
 for(const f of ['spatial.mjs','vendor/SVGRenderer.js','vendor/Projector.js','vendor/three.module.js']){
  const code=await readFile('dist/'+f,'utf8');for(const m of code.matchAll(/from ['"](\.\/[^'"]+)['"]/g))await access(resolve('dist',f,'..',m[1].split('?')[0]));
 }
 await access('dist/vendor/THREE-LICENSE.txt');
});

