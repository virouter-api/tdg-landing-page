const fs=require('node:fs')
const read=f=>fs.readFileSync(f,'utf8')
const api=read('api/lead.js')
fs.writeFileSync('sheets/Code.gs','const catalog='+JSON.stringify(require('../public/catalog.js'))+'\n'+api.slice(api.indexOf('const validQty'),api.indexOf('async function handle'))+read('sheets/receiver.js').replace(/^\uFEFF/,''))
