const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const context={PropertiesService:{getScriptProperties:()=>({getProperty:()=>"test"})},SpreadsheetApp:{flush(){}},Utilities:{base64EncodeWebSafe:x=>x,computeDigest:(_,s)=>s,DigestAlgorithm:{},Charset:{}}}
vm.runInNewContext(fs.readFileSync('sheets/Code.gs','utf8'),context)
function fixture(){
 const data={}
 const book={getSheetByName(n){
 const rows=data[n]??=[[]]
 return {getLastRow:()=>rows.length,getRange:(r,c,h,w)=>({
 setNumberFormat(){},getValues:()=>rows.slice(r-1,r-1+h).map(x=>x.slice(0,w)),
 setValues:values=>values.forEach((x,i)=>rows[r-1+i]=x)})}
 }}
 const raw={id:crypto.randomUUID(),name:'Khách thử',phone:'0900000000',logo:true,lines:[{sku:'18',qty:5},{sku:'17',qty:5}]}
 const save=changes=>context.save_(book,context.validate({...raw,...changes}),{source:'Facebook',campaign:'=TEST'})
 return {raw,save,data}
}
test('Sheets stores 10 sets, 2 details and leading zero',()=>{
 const {save,data}=fixture()
 assert.equal(save().code,200)
 const row=data['Khách hàng'][1]
 assert.equal(row[3],'0900000000');assert.equal(row[6],7770000);assert.equal(row[7],'Facebook');assert.equal(row[9],'TEST')
 assert.equal(data['Chi tiết'].length,3);assert.equal(data.Sales[1][4],'Lead mới')
})
test('retries repair partial writes without duplicates',()=>{
 const {save,data}=fixture();save();data['Chi tiết'].pop();data.Sales.pop();save();save()
 assert.equal(data.Sales.length,2);assert.equal(data['Khách hàng'].length,2);assert.equal(data['Chi tiết'].length,3)
 assert.equal(save({name:'Khách khác'}).code,409)
})
test('rate limit for repeated phone',()=>{
 const {save}=fixture(); for(let n=0;n<5;n++)assert.equal(save({id:crypto.randomUUID()}).code,200)
 assert.equal(save({id:crypto.randomUUID()}).code,429)
})
test('No product and logo boundary',()=>{
 const {save,data,raw}=fixture()
 assert.equal(context.validate({...raw,lines:[],amount:9}),undefined)
 assert.equal(save({lines:[],amount:10}).code,200);assert.equal(data['Khách hàng'][1][6],'')
})
test('Proxy requires matching Google acknowledgement',async()=>{
 const config=require('../sheets/config.json'),handler=require('../api/lead.js'),{raw}=fixture()
 config.origin='https://example.test';config.url='https://script.google.com/macros/s/fake/exec'
 const req={headers:{origin:config.origin,'content-type':'application/json'},method:'POST',body:raw}
 const res={setHeader(){},status(code){this.code=code;return this},json(){return this.code}}
 global.fetch=async()=>Response.json({code:200})
 assert.equal(await handler(req,res),503)
 global.fetch=async()=>Response.json({code:200,id:raw.id,count:10,models:2,logo:true})
 assert.equal(await handler(req,res),200)
})
