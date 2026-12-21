import {test} from 'node:test';
import assert from 'node:assert/strict';
import {evaluateLedger} from '../khds-implementation.mjs';
const source='khds/research/institutions/test/case56/knowledge-extraction.md';
const item={id:'IMP-001',title:'Title',priority:'P1',status:'proposed',targets:['index.html'],evidenceRefs:[source],finding:'Finding',transferHypothesis:'Hypothesis',acceptanceCriteria:['Criterion'],metric:{measure:'Metric',status:'unmeasured'},effort:'small',owner:'unassigned',reviewer:'Brian',validation:[]};
const record={key:'case:56',source,decision:'mapped',itemIds:['IMP-001'],rationale:'Test'};
const h=n=>({caseNumber:n,canonicalPath:'khds/research/institutions/test/case'+n+'/',dossierComplete:true,administrativeReconciliation:true});
function fixture(){return {manifest:{latestCompletedCase:{caseNumber:56}},history:{cases:[h(56)]},legacy:['old'],backlog:{schemaVersion:1,items:[structuredClone(item)]},intake:{schemaVersion:1,baselineLatestCase:56,records:[structuredClone(record)]},exists:()=>true};}
test('published history only; historical gaps are reported, not errors',()=>{
 const r=evaluateLedger(fixture()); assert.deepEqual(r.errors,[]);assert.equal(r.historicalPending.length,1);assert.equal(r.newPending.length,0);
});
test('new publication is reported, unfinished case is not',()=>{
 const f=fixture();f.history.cases.push(h(57),{...h(58),dossierComplete:false});f.manifest.latestCompletedCase.caseNumber=57;
 const r=evaluateLedger(f);assert.deepEqual(r.errors,[]);assert.deepEqual(r.newPending.map(x=>x.key),['case:57']);
});
test('rejects unregistered source, duplicate IDs and released item without approval/evidence',()=>{
 const f=fixture();f.backlog.items[0].status='released';f.backlog.items.push(structuredClone(item));f.intake.records[0].source='staging/case57.md';
 const r=evaluateLedger(f);assert(r.errors.some(x=>x.includes('duplicate')));assert(r.errors.some(x=>x.includes('canonical')));assert(r.errors.some(x=>x.includes('approval')));assert(r.errors.some(x=>x.includes('release')));
});
