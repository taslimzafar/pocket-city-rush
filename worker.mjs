const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}})
const fields={rush:1e9,light:2,jobs:31,rescues:1e9,rent:9999999999999,city:2,best:1000000,perfect:1000000,stage:1000000,coins:1e9,built:30,record:1e6,up:30,skin:3,deliveries:1e9}
function clean(s){
 if(!s||typeof s!=='object'||!s.stage)return null
 let out={}
 for(const [key,max] of Object.entries(fields)){
 const n=s[key]??0
 if(!Number.isInteger(n)||n<0||n>max)return null
 out[key]=n
 }
 if(out.up>out.built)return null
 out.day=/^\d{4}-\d\d-\d\d$/.test(s.day)?s.day:''
 return out
}
export default {async fetch(req,env){
 const path=new URL(req.url).pathname
 if(path==='/')return new Response(page,{headers:{'Content-Type':'text/html; charset=utf-8'}})
 if(!['/league','/save','/race'].includes(path))return json({},404)
 const id=req.headers.get('oai-authenticated-user-id'),db=env.DB
 const post=req.method==='POST'
 if(post&&(!id||req.headers.get('Origin')!==new URL(req.url).origin||req.headers.get('Content-Type')!=='application/json'))return json({},403)
 if(!post&&req.method!=='GET')return json({},405)
 if(!id&&path!=='/league')return json({},401)
 let body={}
 if(post){
 const raw=await req.text()
 if(raw.length>2048)return json({},413)
 try{body=JSON.parse(raw)||{}}catch{return json({},400)}
 }
 await db.prepare('CREATE TABLE IF NOT EXISTS profiles (id TEXT PRIMARY KEY,driver TEXT,slot TEXT,week INTEGER,points INTEGER,run TEXT,started INTEGER,steps INTEGER)').run()
 const now=Date.now(),week=Math.floor((now+259200000)/604800000)
 if(id)await db.prepare('INSERT OR IGNORE INTO profiles (id,driver) VALUES(?,?)').bind(id,'Cab-'+crypto.randomUUID().slice(0,8)).run()
 const row=id?await db.prepare('SELECT * FROM profiles WHERE id=?').bind(id).first():null
 if(path==='/save'){
 if(post&&body.erase===true){
 await db.prepare('CREATE TABLE IF NOT EXISTS league (id TEXT PRIMARY KEY,driver TEXT UNIQUE,level INTEGER)').run()
 await db.batch(['profiles','league'].map(t=>db.prepare('DELETE FROM '+t+' WHERE id=?').bind(id)))
 return json({removed:true})
 }
 if(post){
 const s=clean(body)
 if(!s)return json({},400)
 await db.prepare('UPDATE profiles SET slot=? WHERE id=?').bind(JSON.stringify(s),id).run()
 return json({saved:true})
 }
 return json({slot:JSON.parse(row.slot||'null')})
 }
 if(path==='/race'&&post){
 const step=body.start===true?0:row.steps
 if(step===0&&body.start===true){
 const target=crypto.getRandomValues(new Uint8Array(1))[0]%3,run=crypto.randomUUID()+'.'+target
 await db.prepare('UPDATE profiles SET run=?,started=?,steps=0 WHERE id=?').bind(run,now,id).run()
 return json({run:run.split(".")[0],target})
 }
 if(!row.run||body.run!==row.run.split(".")[0]||now-row.started>60000)return json({},409)
 const [key,expected]=row.run.split('.')
 if(body.answer!==Number(expected)){
 await db.prepare('UPDATE profiles SET run=NULL WHERE id=? AND run=?').bind(id,row.run).run()
 return json({lost:true})
 }
 const done=step+1===10,score=Math.max(1,60000-(now-row.started))
 const target=crypto.getRandomValues(new Uint8Array(1))[0]%3,run=crypto.randomUUID()+'.'+target
 const result=await db.prepare('UPDATE profiles SET steps=?,run=?,points=CASE WHEN ? THEN max(CASE WHEN week=? THEN points ELSE 0 END,?) ELSE points END,week=CASE WHEN ? THEN ? ELSE week END WHERE id=? AND run=?').bind(step+1,done?null:run,+done,week,score,+done,week,id,row.run).run()
 if(!result.meta.changes)return json({},409)
 return json(done?{score}:{target,run:run.split(".")[0]})
 }
 const rows=(await db.prepare('SELECT driver,points FROM profiles WHERE week=? ORDER BY points DESC LIMIT 10').bind(week).all()).results
 return json({me:row?.driver||null,rows})
}}
