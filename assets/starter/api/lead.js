const {quote}=require('../public/pricing.js')
const catalog = require('../public/catalog.js')
const {createHash} = require('node:crypto')
const validQty = x => Number.isInteger(x) && x>0 && x<=99999
function validate(b){
 if(!b || typeof b.name!=='string'||typeof b.phone!=='string'||typeof b.logo!=='boolean'||!Array.isArray(b.lines)||b.lines.length>catalog.length)return
 const name=b.name.trim().replace(/\s+/gu,' '),phone=b.phone.replace(/[ .-]/g,'').replace(/^\+?84/,'0')
 if(!/^[\p{L}\p{M} .’'-]{2,90}$/u.test(name)||!/[\p{L}]/u.test(name)||!/^0(?:[35789]\d{8}|2\d{9})$/.test(phone))return
 if(typeof b.id!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(b.id))return
 const lines=[],seen=new Set()
 let count=0,total=0
 for(const row of b.lines){
  const item=catalog.find(x=>String(x[0])===row?.sku)
  if(!item||seen.has(row.sku)||!validQty(row.qty))return
  seen.add(row.sku)
  lines.push({sku:row.sku,name:item[1],qty:row.qty,price:item[2]*1000})
  count+=row.qty;total+=row.qty*item[2]*1000
 }
 if(!lines.length){if(!validQty(b.amount))return;count=b.amount;total=null}
 if(b.logo&&count<10)return
 return {id:b.id,name,phone,lines,count,total,logo:b.logo}
}
async function handle(req,res){
 res.setHeader('Cache-Control','no-store')
 const reply=(status,data={})=>res.status(status).json(data)
 const target=require('../sheets/config.json')
 if(target.enabled){
  const url=target.url
  if(!/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(url))return reply(503)
  if(req.method==='GET')return reply(200,{provider:'sheets'})
  if(req.method!=='POST')return reply(405)
  if(req.headers.origin!==target.origin)return reply(403)
  if(req.headers['content-type']?.split(';')[0]!=='application/json')return reply(415)
  try{
   const b=req.body
   if(JSON.stringify(b||{}).length>8192||!validate(b))return reply(400)
   const result=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),signal:AbortSignal.timeout(21000)})
   if(!result.ok)return reply(503)
   const receipt=await result.json()
   if([400,409,429].includes(receipt.code))return reply(receipt.code)
   const row=validate(b)
   if(receipt.code!==200||receipt.id!==row.id||receipt.count!==row.count||receipt.models!==row.lines.length||receipt.logo!==row.logo)return reply(503)
   return reply(200,{id:row.id,count:row.count,models:row.lines.length,logo:row.logo,...quote(row.total)})
  }catch{return reply(503)}
 }
 const {SITE_ORIGIN,TURNSTILE_SITE_KEY,TURNSTILE_SECRET_KEY,SUPABASE_URL,SUPABASE_SECRET_KEY}=process.env
 if(!SITE_ORIGIN||!TURNSTILE_SITE_KEY||!TURNSTILE_SECRET_KEY||!SUPABASE_URL||!SUPABASE_SECRET_KEY)return reply(503)
 if(req.method==='GET')return reply(200,{siteKey:TURNSTILE_SITE_KEY})
 if(req.method!=='POST')return reply(405)
 if(req.headers.origin!==SITE_ORIGIN)return reply(403)
 if(req.headers['content-type']?.split(';')[0]!=='application/json')return reply(415)
 try{
  const b=req.body
  if(JSON.stringify(b||{}).length>8192)return reply(413)
  const row=validate(b)
  if(!row||typeof b.token!=='string'||!b.token||b.token.length>2048)return reply(400)
  const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:TURNSTILE_SECRET_KEY,response:b.token}),signal:AbortSignal.timeout(5000)})
  if(!verify.ok)return reply(503)
  const v=await verify.json()
  if(!v.success||v.hostname!==new URL(SITE_ORIGIN).hostname||v.action!=='quote')return reply(403)
  const payload={...row};delete payload.id
  const digest=createHash('sha256').update(JSON.stringify(payload)).digest('hex')
  const saved=await fetch(SUPABASE_URL+'/rest/v1/rpc/submit_quote',{method:'POST',headers:{apikey:SUPABASE_SECRET_KEY,'Content-Type':'application/json'},body:JSON.stringify({request_id:row.id,payload,signature:digest}),signal:AbortSignal.timeout(7000)})
  if(!saved.ok)return reply(503)
  const result=await saved.json()
  if(result==='limited')return reply(429)
  if(result==='conflict')return reply(409)
  if(result!=='saved')return reply(503)
  return reply(200,{id:row.id,count:row.count,models:row.lines.length,logo:row.logo,...quote(row.total)})
 }catch{return reply(503)}
}
module.exports=handle
