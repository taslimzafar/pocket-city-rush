export default {async fetch(req,env){
 const path=new URL(req.url).pathname
 if(path==='/')return new Response(page,{headers:{'Content-Type':'text/html; charset=utf-8'}})
 if(path!=='/league')return new Response('Missing',{status:404})
 const id=req.headers.get('oai-authenticated-user-id')
 const db=env.DB
 await db.prepare('CREATE TABLE IF NOT EXISTS league (id TEXT PRIMARY KEY,driver TEXT UNIQUE,level INTEGER)').run()
 let me=null
 if(id){
 const found=await db.prepare('SELECT driver FROM league WHERE id=?').bind(id).first()
 me=found?.driver||'Cab-'+Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('rush/'+id)))).slice(0,5).map(x=>x.toString(16).padStart(2,'0')).join('')
 }
 if(req.method==='POST'){
 if(!id||req.headers.get('Origin')!==new URL(req.url).origin||req.headers.get('Content-Type')!=='application/json')return new Response(null,{status:403})
 const n=(await req.json()).level
 if(!Number.isInteger(n)||n<1||n>10000)return new Response(null,{status:400})
 await db.prepare('INSERT INTO league VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET level=max(level,excluded.level)').bind(id,me,n).run()
 }
 const rows=(await db.prepare('SELECT driver,level FROM league ORDER BY level DESC,driver LIMIT 10').all()).results
 return Response.json({me,rows},{headers:{'Cache-Control':'private, no-store'}})
}}
