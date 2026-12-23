import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import app from './worker.mjs'
const db=new DatabaseSync(':memory:')
const DB={prepare(sql){
 const stmt=db.prepare(sql)
 let args=[]
 return {bind(...a){args=a;return this},first:()=>stmt.get(...args),run:()=>({meta:stmt.run(...args)}),all:()=>({results:stmt.all(...args)})}
},batch:async a=>a.map(x=>x.run())}
async function call(path,body,id='driver'){
 const req=new Request('https://game.test/'+path,{headers:{Origin:'https://game.test','Content-Type':'application/json',...(id?{'oai-authenticated-user-id':id}:{})},...(body?{method:'POST',body:JSON.stringify(body)}:{})})
 const res=await app.fetch(req,{DB})
 return {status:res.status,...await res.json()}
}
test('cloud slots isolate profiles and support deletion',async()=>{
 assert.equal((await call('save',{stage:3},null)).status,403)
 assert.equal((await call('save',{stage:4,coins:-1})).status,400)
 await call('save',{stage:4,coins:77})
 assert.equal((await call('save')).slot.coins,77)
 assert.equal((await call('save',undefined,'second')).slot,null)
 await call('save',{erase:true})
 assert.equal((await call('save')).slot,null)
})
test('weekly race rejects replays and computes scores',async()=>{
 let a=await call('race',{start:true})
 const old=a.run
 for(let i=0;i<10;i++)a=await call('race',{run:a.run,answer:a.target})
 assert.ok(a.score>0)
 assert.equal((await call('race',{run:old,answer:1})).status,409)
 assert.equal((await call('league',undefined,null)).rows[0].points,a.score)
})
