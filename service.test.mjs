import test from 'node:test'
import assert from 'node:assert/strict'
import {distill} from './distill/index.mjs'
test("retain citations",async()=>{
  assert.ok((r=>r.text==='Alpha\nBeta'&&r.sourceLines[0].join()==='1,3')(await distill({"text":"Alpha\nBeta\nAlpha"})))
})
test("query priority",async()=>{
  assert.ok((r=>r.text==='Deadline 2')(await distill({"text":"Other\nDeadline 2","query":"deadline","limit":10})))
})
test("keep superseding correction",async()=>{
  assert.ok((r=>r.text.includes('replaces'))(await distill({"text":"Deadline 2\nDeadline 3 replaces 2","query":"deadline","limit":21})))
})
