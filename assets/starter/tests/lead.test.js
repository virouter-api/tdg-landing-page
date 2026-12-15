const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs')
require('../sheets/config.json').enabled=false;const handler=require('../api/lead.js')
const origin='https://example.test'
const env={SITE_ORIGIN:origin,SUPABASE_URL:'https://db.test',SUPABASE_SECRET_KEY:'fake',TURNSTILE_SITE_KEY:'public-test',TURNSTILE_SECRET_KEY:'fake'}
const sample={name:'Khách thử',phone:'+84 900 000 000',id:crypto.randomUUID(),logo:true,lines:[{sku:'18',qty:30},{sku:'17',qty:50}],token:'test'}
async function run(changes={},db='saved',challenge=true,method='POST',enabled=true){
 Object.assign(process.env,env)
 if(!enabled)delete process.env.TURNSTILE_SECRET_KEY
 let sent
 global.fetch=async(url,opts)=>{
 if(url.includes('cloudflare'))return Response.json({success:challenge,hostname:'example.test',action:'quote'})
 sent=JSON.parse(opts.body)
 return db==='offline'?new Response('',{status:503}):Response.json(db)
 }
 const res={setHeader(){},status(code){this.code=code;return this},json(data){return {code:this.code,data,sent}}}
 return handler({body:{...sample,...changes},headers:{origin,'content-type':'application/json'},method},res)
}
test('80 sets, server price, no contact in receipt',async()=>{
 const r=await run({total:10})
 assert.equal(r.code,200);assert.equal(r.sent.payload.total,63980000)
 assert.equal(r.sent.payload.phone,'0900000000')
 assert.deepEqual(r.data,{id:sample.id,count:80,models:2,logo:true,...require('../public/pricing.js').quote(63980000)})
})
for(const [title,changes,code] of [
 ['9 logo',{lines:[],amount:9},400],['10 logo',{lines:[],amount:10},200],['no model',{lines:[],amount:5,logo:false},200],
 ['invalid phone',{phone:'123'},400],['missing name',{name:'   '},400],['unknown sku',{lines:[{sku:'x',qty:51}]},400],
 ['fraction',{lines:[],amount:10.2},400],['duplicate product',{lines:[sample.lines[0],sample.lines[0]]},400],
 ['missing verify',{token:''},400],['no quantity',{lines:[]},400]
])test(title,async()=>assert.equal((await run(changes)).code,code))
test('verification rejected',async()=>{const r=await run({},'saved',false);assert.equal(r.code,403);assert.equal(r.sent,undefined)})
test('config missing',async()=>assert.equal((await run({},'saved',true,'GET',false)).code,503))
test('public config',async()=>assert.deepEqual((await run({},'saved',true,'GET')).data,{siteKey:'public-test'}))
for(const [db,code] of [['offline',503],['unexpected',503],['limited',429],['conflict',409]])test(db,async()=>assert.equal((await run({},db)).code,code))
test('same attempt keeps key and digest',async()=>assert.deepEqual((await run()).sent,(await run({token:'second'})).sent))
test('catalog and page assets',()=>{
 assert.equal(require('../public/catalog.js').length,16)
 for(const file of ['index','cam-on']){
 const html=fs.readFileSync('public/'+file+'.html','utf8')
 for(const match of html.matchAll(/assets\/[a-f0-9]+\.\w+/g))assert.ok(fs.existsSync('public/'+match[0]))
 for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(match[1])
 }
})

test('mixed models use combined logo threshold',async()=>{
 for(const [qty,expected] of [[4,400],[5,200]]){
 const result=await run({lines:[{sku:'18',qty:5},{sku:'17',qty}]})
 assert.equal(result.code,expected)
 }
})
test('published pages match logo policy and preserve discount',()=>{
 for(const page of ['index','cam-on']){
 const s=fs.readFileSync('public/'+page+'.html','utf8')
 assert.doesNotMatch(s,/50 bộ|xem thử|bản demo|bản thử nghiệm/i)
 assert.match(s,/10 bộ/)
 if(page==='index')assert.match(s,/Chiết khấu ngay 30% cho đơn từ 5 triệu/)
 }
})

