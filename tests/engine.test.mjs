import test from 'node:test';import assert from 'node:assert/strict';import config from '../src/config.mjs';import {evaluate} from '../src/engine.mjs';
test('fixture clusters 5+2 and unmapped 1',()=>{let r=evaluate(config.seed);assert.deepEqual(r.groups.map(g=>g.rows.length),[5,2]);assert.equal(r.unmapped.length,1)});
test('non transitive clustering',()=>{let rows=[0,10,20].map((m,i)=>({...config.seed.rows[0],report_id:'X'+i,reported_at:`2026-12-04T09:${String(m).padStart(2,'0')}:00+07:00`}));assert.deepEqual(evaluate({window:15,rows}).groups.map(g=>g.rows.length),[2,1])});
test('duplicate IDs not counted',()=>{let r=evaluate({...config.seed,rows:[...config.seed.rows,config.seed.rows[0]]});assert.equal(r.invalid.length,2);assert.equal(r.groups.reduce((a,g)=>a+g.rows.length,0),6)});
test('malformed time held for review',()=>assert.equal(evaluate({...config.seed,rows:[{...config.seed.rows[0],reported_at:'bad'}]}).invalid.length,1));
test('invalid window rejected',()=>assert.equal(evaluate({...config.seed,window:0}).valid,false));
