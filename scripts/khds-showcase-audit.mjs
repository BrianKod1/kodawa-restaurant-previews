#!/usr/bin/env node
// Read-only inventory and first-pass QA for the tracked showcase (not KHDS research).
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const posix = path.posix;
const routePattern = /^(index\.html|previews\/[^/]+\/index\.html|khds-builds\/[^/]+\/(?:[^/]+\/)*index\.html)$/;
const walk = (root, dir = '') => fs.readdirSync(path.join(root, dir), { withFileTypes: true })
  .flatMap(e => {
    if (['.git','node_modules','.codex','screenshots'].includes(e.name)) return [];
    const p = dir ? dir + '/' + e.name : e.name;
    return e.isDirectory() ? walk(root, p) : e.isFile() ? [p] : [];
  });
const tags = (text, name) => [...text.matchAll(new RegExp('<'+name+'\\b(?:[^>"\']|"[^"]*"|\'[^\']*\')*>','gi'))].map(m => m[0]);
const attr = (tag, key) => {
  const m = tag.match(new RegExp('(?:^|\\s)'+key+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))','i'));
  return m ? m[1] ?? m[2] ?? m[3] : null;
};
const clean = s => s.replace(/<!--[^]*?-->/g,'');
const plain = s => s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const decode = s => { try { return decodeURIComponent(s); } catch { return s; } };
function resolveLocal(owner, url, files) {
  if (!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return null;
  const [pathname, fragment] = url.split('#');
  const p = decode(pathname.split('?')[0]);
  let target = p ? posix.normalize(p.startsWith('/') ? p.slice(1) : posix.join(posix.dirname(owner),p)) : owner;
  if (target.replace(/\/$/,'') === '.' || target === '') target = 'index.html';
  else if (p.endsWith('/') || (!files.has(target) && files.has(target.replace(/\/$/,'')+'/index.html'))) target = target.replace(/\/$/,'')+'/index.html';
  return {target, fragment: fragment ? decode(fragment) : null};
}
export function staticAudit(root, inventory) {
  const files = new Set(inventory ?? walk(root));
  const pages = [...files].filter(p => routePattern.test(p)).sort();
  const read = p => fs.readFileSync(path.join(root,p),'utf8');
  const docs = new Map(pages.map(p => [p,clean(read(p))]));
  const issues = [];
  const issue = (page, kind, detail) => issues.push({page,kind,detail});
  const routes = pages.map(page => {
    const html = docs.get(page);
    const anchors = tags(html,'a');
    const links = anchors.map(x=>attr(x,'href')).filter(x=>x!==null);
    const ids = [...html.matchAll(/\sid\s*=\s*["']([^"']+)["']/gi)].map(x=>x[1]);
    const imgs = tags(html,'img');
    const forms = tags(html,'form');
    const h1 = [...html.matchAll(/<h1\b[^>]*>([^]*?)<\/h1>/gi)].map(x=>plain(x[1]));
    const linked = new Set();
    if (!/<html\b[^>]*\blang\s*=/i.test(html)) issue(page,'missing-language','html language');
    if (!/<meta\b[^>]*\bname\s*=\s*["']viewport["']/i.test(html)) issue(page,'missing-viewport','viewport meta');
    if (!/<meta\b[^>]*\bname\s*=\s*["']description["']/i.test(html)) issue(page,'missing-description','description meta');
    if (h1.length!==1) issue(page,'heading-count',String(h1.length));
    for (const id of new Set(ids)) if (ids.filter(x=>x===id).length>1) issue(page,'duplicate-id',id);
    for (const [i,img] of imgs.entries()) if (attr(img,'alt')===null) issue(page,'missing-alt',attr(img,'src')??String(i));
    const placeholderCounts=new Map();
    for (const m of html.matchAll(/(<a\b(?:[^>"']|"[^"]*"|'[^']*')*>)([^]*?)<\/a>/gi)) {
      if(attr(m[1],'href')!=='#') continue;
      const label=attr(m[1],'aria-label')||plain(m[2])||'(unnamed)';
      const count=(placeholderCounts.get(label)??0)+1;
      placeholderCounts.set(label,count);
      issue(page,'placeholder-link',label+' ['+count+']');
    }
    const inspect = (owner,url) => {
      const r = resolveLocal(owner,url,files);
      if (!r) return;
      if (!files.has(r.target)) { issue(page,'missing-local-target',owner+' → '+url); return; }
      if (routePattern.test(r.target)) linked.add(r.target);
      if (r.fragment && docs.has(r.target)) {
        const h = docs.get(r.target);
        const named = [...h.matchAll(/\s(?:id|name)\s*=\s*["']([^"']+)["']/gi)].map(x=>x[1]);
        if (!named.includes(r.fragment)) issue(page,'missing-fragment',owner+' → '+url);
      }
    };
    for(const m of html.matchAll(/\b(?:href|src|poster)\s*=\s*["']([^"']+)["']/gi)) inspect(page,m[1]);
    // Follow local stylesheets and @imports, including url() declarations.
    const cssSeen = new Set();
    const inspectCss = (owner, css) => {
      if (cssSeen.has(owner)) return;
      cssSeen.add(owner);
      for(const m of css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/gi)) inspect(owner,(m[1]??m[2]??m[3]).trim());
      for(const m of css.matchAll(/@import\s+(?:url\(\s*)?["']([^"']+)["']/gi)){
        const r = resolveLocal(owner,m[1],files);
        if(r && files.has(r.target) && r.target.endsWith('.css') && fs.existsSync(path.join(root,r.target))) inspectCss(r.target,read(r.target));
      }
    };
    for(const tag of tags(html,'link')) {
      if(attr(tag,'rel')!=='stylesheet') continue;
      const href=attr(tag,'href'), r=resolveLocal(page,href,files);
      if(r && files.has(r.target) && fs.existsSync(path.join(root,r.target))) inspectCss(r.target,read(r.target));
    }
    inspectCss(page,[...html.matchAll(/<style\b[^>]*>([^]*?)<\/style>/gi)].map(m=>m[1]).join('\n')+'\n'+[...html.matchAll(/\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map(m=>m[1]??m[2]).join('\n'));
    return {page,title:plain(html.match(/<title\b[^>]*>([^]*?)<\/title>/i)?.[1]??''),h1,images:imgs.length,forms:forms.length,placeholderLinks:links.filter(x=>x==='#').length,localPageLinks:[...linked].sort()};
  });
  const linkedFromHome=new Set(routes.find(x=>x.page==='index.html')?.localPageLinks??[]);
  for(const p of pages.filter(x=>/^previews\//.test(x)||/^khds-builds\/[^/]+\/index\.html$/.test(x))) {
    if(!linkedFromHome.has(p)) issue(p,'not-linked-from-showcase','index.html');
  }
  const distinct=[...new Map(issues.map(i=>[JSON.stringify(i),i])).values()].sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
  return {routes,issues:distinct};
}
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.jpeg':'image/jpeg','.jfif':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.gif':'image/gif','.pdf':'application/pdf','.woff2':'font/woff2'};
async function browserAudit(root,routes,screenshots) {
  const {chromium}=createRequire(import.meta.url)('playwright');
  const server=createServer((req,res)=>{
    try{
      const url=new URL(req.url,'http://localhost');
      let file=path.resolve(root,'.'+decode(url.pathname));
      const relative=path.relative(root,file);
      if(relative.startsWith('..')||path.isAbsolute(relative)) {res.writeHead(403);res.end();return;}
      if(fs.existsSync(file)&&fs.statSync(file).isDirectory()) file=path.join(file,'index.html');
      if(!fs.existsSync(file)||!fs.statSync(file).isFile()) {res.writeHead(404);res.end();return;}
      res.setHeader('Content-Type',mime[path.extname(file).toLowerCase()]??'application/octet-stream');
      fs.createReadStream(file).pipe(res);
    }catch{res.writeHead(400);res.end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  let browser;
  const results=[];
  try{
    browser=await chromium.launch({headless:true,...(process.env.KHDS_CHROMIUM_PATH?{executablePath:process.env.KHDS_CHROMIUM_PATH}:{})});
    if(screenshots) fs.mkdirSync(screenshots,{recursive:true});
    const jobs=routes.flatMap(({page})=>[{route:page,width:390,height:844},{route:page,width:1440,height:900}]);
    async function run(j){
      const context=await browser.newContext({viewport:{width:j.width,height:j.height},reducedMotion:'reduce'});
      const external=new Set(), missing=new Set(), errors=new Set();
      await context.route('**/*',r=>{const u=r.request().url();if(!u.startsWith(origin+'/')&&!u.startsWith('data:')&&!u.startsWith('blob:')){external.add(new URL(u).hostname);return r.abort();}return r.continue();});
      const page=await context.newPage();
      page.on('pageerror',e=>errors.add(e.message));
      page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(origin+'/'))missing.add(new URL(r.url()).pathname);});
      let result={...j};
      try{
        await page.goto(origin+'/'+j.route,{waitUntil:'load',timeout:20000});
        await page.waitForTimeout(1850); // legacy loading overlays
        const first=await page.evaluate(()=>({title:document.title, viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,
          h1Visible:[...document.querySelectorAll('h1')].some(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return !!r.width&&!!r.height&&c.visibility!=='hidden'&&c.display!=='none';}),
          focusables:document.querySelectorAll('a[href],button,input,select,textarea').length
        }));
        if(screenshots) await page.screenshot({path:path.join(screenshots,j.route.replaceAll('/','__')+'-'+j.width+'.png'),animations:'disabled',timeout:10000});
        // Scroll every section to trigger lazy loading and reveal observers. External requests stay blocked.
        await page.evaluate(async()=>{
          document.documentElement.style.scrollBehavior='auto';
          for(let y=0;y<document.documentElement.scrollHeight;y+=Math.max(500,innerHeight-100)){
            scrollTo(0,y); await new Promise(r=>setTimeout(r,15));
          }
        });
        await page.waitForTimeout(350);
        const later=await page.evaluate(()=>({
          scrollWidth:document.documentElement.scrollWidth,brokenImages:[...document.images].filter(x=>x.getAttribute('src')&&x.complete&&!x.naturalWidth).map(x=>x.getAttribute('src')),
          unnamedButtons:[...document.querySelectorAll('button')].filter(x=>!(x.getAttribute('aria-label')||x.getAttribute('aria-labelledby')||x.textContent.trim()||x.getAttribute('title'))).length,
          unlabeledFields:[...document.querySelectorAll('input:not([type=hidden]),select,textarea')].filter(x=>!(x.labels?.length||x.getAttribute('aria-label')||x.getAttribute('aria-labelledby'))).length,
          reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches
        }));
        result={...result,...first,...later,overflow:Math.max(first.scrollWidth,first.bodyWidth,later.scrollWidth)-j.width};
      }catch(e){result.error=String(e.message).split('\n')[0];}
      result.pageErrors=[...errors];result.missingResponses=[...missing];result.blockedExternalHosts=[...external];
      await context.close();
      return result;
    }
    for(let i=0;i<jobs.length;i+=4) results.push(...await Promise.all(jobs.slice(i,i+4).map(run)));
  } finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
  return results;
}
const key = i => [i.page,i.kind,i.detail].join('|');
export function regressions(previous,current){
  const old=new Set(previous.issues.map(key));
  const currentRoutes=new Set(current.routes.map(r=>r.page));
  return [...current.issues.filter(i=>!old.has(key(i))),...previous.routes.filter(r=>!currentRoutes.has(r.page)).map(r=>({page:r.page,kind:'removed-route',detail:'Previously inventoried route is absent'}))];
}
async function main(){
  const argv=process.argv.slice(2);
  const opt=name=>{const i=argv.indexOf(name);return i===-1?undefined:argv[i+1];};
  const root=path.resolve(opt('--root')??'.');
  const inventory=opt('--inventory')?JSON.parse(fs.readFileSync(opt('--inventory'),'utf8')).filter(x=>x.type==='blob').map(x=>x.path):undefined;
  const report={schemaVersion:1, scope:'source and isolated-render QA; not operator or accessibility certification', ...staticAudit(root,inventory)};
  if(argv.includes('--browser')) report.browser=await browserAudit(root,report.routes,opt('--screenshots'));
  if(opt('--compare')){
    const baseline=JSON.parse(fs.readFileSync(opt('--compare'),'utf8'));
    report.newIssues=regressions(baseline,report);
    if(report.newIssues.length) process.exitCode=1;
  }
  if(opt('--out')) fs.writeFileSync(opt('--out'),JSON.stringify(report,null,2)+'\n');
  else console.log(JSON.stringify(report,null,2));
  console.error('Showcase audit: '+report.routes.length+' routes, '+report.issues.length+' source findings'+(report.browser?', '+report.browser.length+' rendered viewports':'')+(report.newIssues?', '+report.newIssues.length+' new source findings':''));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href) main().catch(e=>{console.error(e);process.exitCode=1;});
