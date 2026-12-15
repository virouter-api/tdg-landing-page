const test=require('node:test'),assert=require('node:assert/strict')
const {quote,quoteText}=require('../public/pricing.js')
for(const [limit,before,rate] of [[5,0,30],[10,30,40],[30,40,45],[100,45,50],[200,50,55],[300,55,null]]){
 test(limit+' million boundary',()=>{
 const n=limit*1e6
 assert.equal(quote(n-1).rate,before)
 assert.equal(quote(n).rate,rate)
 assert.equal(quote(n).net,rate===null?null:n*(100-rate)/100)
 assert.equal(quote(n+1).rate,rate)
 })
}
test('combined cart and manual quote',()=>{
 assert.equal(quote(5*686000+5*868000).net,5439000)
 assert.equal(quote(null).net,null)
 assert.match(quoteText(300000000),/báo giá riêng/)
})
