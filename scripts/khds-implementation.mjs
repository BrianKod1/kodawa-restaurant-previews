#!/usr/bin/env node
// Read-only bridge from published KHDS research to concept implementation.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const text = x => typeof x==='string'&&x.trim().length>0;
const list = x => Array.isArray(x)&&x.length>0&&x.every(text);
const knownStatus=new Set(['proposed','deferred','implementation','review','approved','released','rejected']);
const priorities=new Set(['P0','P1','P2']);
const decisions=new Set(['mapped','deferred','not-applicable']);
const route=/^(index\.html|previews\/[^/]+\/index\.html|khds-builds\/[^/]+\/(?:[^/]+\/)*index\.html)$/;
export function evaluateLedger({manifest,history,legacy,backlog,intake,exists}){
  const errors=[];
  const add=(m)=>errors.push(m);
  const published=history.cases.filter(c=>c.dossierComplete&&c.administrativeReconciliation);
  const lookup=new Map(published.map(c=>['case:'+c.caseNumber,c.canonicalPath.replace(/\/$/,'')+'/knowledge-extraction.md']));
  for(const slug of legacy) lookup.set('legacy:'+slug,'khds/research/restaurants/'+slug+'/knowledge-extraction.md');
  const latest=manifest.latestCompletedCase.caseNumber;
  if(backlog.schemaVersion!==1||intake.schemaVersion!==1) add('Unsupported ledger schemaVersion');
  if(!Number.isInteger(intake.baselineLatestCase)||intake.baselineLatestCase>latest) add('Invalid intake baseline');
  if(!lookup.has('case:'+latest)) add('Latest published case absent from reconciled history');
  if(!Array.isArray(backlog.items)||!Array.isArray(intake.records)) return {errors:[...errors,'Invalid ledger arrays'],pending:[],newPending:[],historicalPending:[]};
  const itemIds=new Set();
  for(const item of backlog.items){
    const id=item.id;
    if(!/^IMP-\d{3,}$/.test(id??'')||itemIds.has(id)) add('Missing or duplicate implementation ID: '+id);
    itemIds.add(id);
    if(!knownStatus.has(item.status)||!priorities.has(item.priority)) add(id+': invalid status or priority');
    for(const k of ['title','finding','transferHypothesis','effort','owner','reviewer']) if(!text(item[k])) add(id+': missing '+k);
    for(const k of ['targets','evidenceRefs','acceptanceCriteria']) if(!list(item[k])) add(id+': missing '+k);
    for(const p of item.targets??[]) if(!route.test(p)||!exists(p)) add(id+': invalid target '+p);
    for(const p of item.evidenceRefs??[]) if(typeof p!=='string'||p.startsWith('/')||p.split('/').includes('..')||!exists(p)) add(id+': missing evidence '+p);
    if(!text(item.metric?.measure)||!['unmeasured','measured'].includes(item.metric?.status)) add(id+': missing metric/measurement status');
    if(item.metric?.status==='measured'&&(!text(item.metric.result)||!text(item.metric.evidence))) add(id+': measured metric needs result and evidence');
    if(!Array.isArray(item.validation)) add(id+': validation must be an array');
    if(['review','approved','released'].includes(item.status)&&!list(item.validation)) add(id+': review requires test evidence');
    if(['approved','released'].includes(item.status)&&(!text(item.approval?.by)||!text(item.approval?.date)||!text(item.approval?.reviewRef))) add(id+': explicit approval record required');
    if(item.status==='released'&&(!text(item.release?.commit)||!text(item.release?.verification))) add(id+': release requires commit and live verification');
  }
  const seen=new Set();
  for(const r of intake.records){
    if(seen.has(r.key)) add('Duplicate intake key '+r.key);
    seen.add(r.key);
    if(!lookup.has(r.key)||lookup.get(r.key)!==r.source||!exists(r.source)) add('Intake must point to published canonical source: '+r.key);
    if(!decisions.has(r.decision)||!text(r.rationale)||!Array.isArray(r.itemIds)) add('Invalid intake disposition '+r.key);
    if(r.decision==='mapped'&&!list(r.itemIds)) add('Mapped intake needs item ID '+r.key);
    for(const id of r.itemIds??[]) if(!itemIds.has(id)) add(r.key+': unrecognized item '+id);
  }
  const pending=[...lookup].filter(([k])=>!seen.has(k)).map(([key,source])=>({key,source}));
  const newPending=pending.filter(x=>x.key.startsWith('case:')&&Number(x.key.slice(5))>intake.baselineLatestCase);
  const historicalPending=pending.filter(x=>!newPending.includes(x));
  return {errors,publishedCount:lookup.size,latest,newPending,historicalPending,pending,items:backlog.items};
}
function main(){
  const args=process.argv.slice(2),command=args[0]??'status';
  if(!['status','check'].includes(command)) throw Error('Use status or check; this script never writes state.');
  const at=args.indexOf('--root'),root=path.resolve(at>=0?args[at+1]:'.');
  const ii=args.indexOf('--inventory');
  const inventory=ii>=0?new Set(JSON.parse(fs.readFileSync(args[ii+1],'utf8')).filter(x=>x.type==='blob').map(x=>x.path)):null;
  const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
  const exists=p=>fs.existsSync(path.join(root,p))||Boolean(inventory?.has(p)); // --inventory is for a pinned read-only mirror only
  const legacy=inventory?[...inventory].filter(p=>/^khds\/research\/restaurants\/[^/]+\/knowledge-extraction\.md$/.test(p)).map(p=>p.split('/')[3])
    :fs.readdirSync(path.join(root,'khds/research/restaurants'),{withFileTypes:true}).filter(x=>x.isDirectory()&&exists('khds/research/restaurants/'+x.name+'/knowledge-extraction.md')).map(x=>x.name);
  const r=evaluateLedger({manifest:read('khds/state/current-case.json'),history:read('khds/state/case-history.json'),backlog:read('khds/implementation/backlog.json'),intake:read('khds/implementation/intake.json'),legacy,exists});
  if(r.errors.length){console.error(r.errors.join('\n'));process.exitCode=1;return;}
  const byPriority=['P0','P1','P2'].map(priority=>({priority,items:r.items.filter(i=>i.priority===priority&&['proposed','implementation','review'].includes(i.status)).map(i=>({id:i.id,status:i.status,title:i.title}))}));
  const result={latestPublishedCase:r.latest,publishedSources:r.publishedCount,triaged:r.publishedCount-r.pending.length,unreviewedHistorical:r.historicalPending.length,newCasesRequiringIntake:r.newPending,backlog:byPriority};
  if(command==='status') result.historicalPending=r.historicalPending;
  console.log(JSON.stringify(result,null,2));
  if(args.includes('--strict-intake')&&r.newPending.length){console.error('New published cases need implementation intake. Research publication remains independent.');process.exitCode=1;}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href) {try{main()}catch(e){console.error(e);process.exitCode=1;}}
