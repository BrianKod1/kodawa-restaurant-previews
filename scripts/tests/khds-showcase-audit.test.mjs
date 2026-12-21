import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {staticAudit,regressions} from '../khds-showcase-audit.mjs';
const page=body=>'<html lang="en"><head><meta name="viewport" content="width=device-width"><meta name="description" content="test"><title>Page</title></head><body id="top"><h1>Title</h1>'+body+'</body></html>';
function fixture(t){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'khds-audit-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const write=(p,s)=>{const f=path.join(root,p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s);};
  write('index.html',page('<a href="./previews/test/">Test</a>'));
  write('previews/test/index.html',page('<a href="../../#top">Home</a><link rel="stylesheet" href="./style.css"><img alt="test" src="./a.png">'));
  write('previews/test/style.css','a{background:url("data:image/svg+xml,%3Csvg%3Efilter=url(%23n)%3C/svg%3E")}');
  write('previews/test/a.png','fixture');
  return {root,write};
}
test('discovers all routes, handles directory/hash references and SVG data URLs',t=>{
 const {root}=fixture(t); const a=staticAudit(root);
 assert.equal(a.routes.length,2); assert.deepEqual(a.issues,[]);
});
test('finds missing target, fragment, new placeholder and orphaned route',t=>{
 const {root,write}=fixture(t);
 const old=staticAudit(root);
 write('previews/test/index.html',page('<a href="#missing">broken</a><a href="#">Reserve</a><img src="missing.png">'));
 write('previews/other/index.html',page('Other'));
 const next=staticAudit(root),kinds=new Set(regressions(old,next).map(x=>x.kind));
 assert.deepEqual(kinds,new Set(['missing-alt','missing-fragment','missing-local-target','not-linked-from-showcase','placeholder-link']));
});
test('existing source findings do not fail regression; route removal does',t=>{
 const {root,write}=fixture(t);
 write('previews/test/index.html',page('<a href="#">Reserve</a>'));
 const a=staticAudit(root); assert.deepEqual(regressions(a,a),[]);
 fs.rmSync(path.join(root,'previews/test'),{recursive:true});
 assert(regressions(a,staticAudit(root)).some(x=>x.kind==='removed-route'));
});

test('Avenlo showcase introduces its backstory before offering the two prototype routes',()=>{
 const read=rel=>fs.readFileSync(new URL('../../'+rel,import.meta.url),'utf8');
 const html=read('index.html');
 const card=html.match(/<article class="khds-case khds-case-additional">([^]*?)<\/article>/)?.[1];
 assert.ok(card,'Avenlo showcase card');
 assert.match(card,/<a class="khds-visual" href="\.\/khds-builds\/avenlo-house\/backstory\//);
 const links=card.match(/<div class="khds-links">([^]*?)<\/div>/)?.[1];
 assert.ok(links);
 assert.match(links.trim(),/^<a class="khds-primary" href="\.\/khds-builds\/avenlo-house\/backstory\/">Read the full backstory/);
 assert.match(links,/href="\.\/khds-builds\/avenlo-house\/"/);
 assert.match(links,/href="\.\/khds-builds\/avenlo-house\/ops\/"/);
 const story=read('khds-builds/avenlo-house/backstory/index.html');
 assert.match(story,/<h1[^>]*>Avenlo <em>House\.<\/em><\/h1>/);
 assert.match(story,/href="\.\.\/"/);
 assert.match(story,/href="\.\.\/ops\/"/);
 assert.match(story,/href="\.\.\/\.\.\/\.\.\/#khds-builds"/);
 assert.match(read('khds-builds/avenlo-house/index.html'),/href="backstory\/">Read the full backstory/);
});
