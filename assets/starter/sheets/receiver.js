const BOOK=PropertiesService.getScriptProperties().getProperty('TDG_BOOK_ID')
const tabs={
 'Khách hàng':['Mã lead','Ngày giờ','Họ và tên','Điện thoại','Số bộ','In logo','Tạm tính (đ)','Nguồn','Kênh','Chiến dịch','Nội dung','Sản phẩm','Dấu kiểm'],
 'Chi tiết':['Mã lead','Mã mẫu','Sản phẩm','Số bộ','Đơn giá','Thành tiền'],
 'Sales':['Mã lead','Họ và tên','Điện thoại','Phụ trách','Trạng thái','Ngày hẹn','Ghi chú','Báo giá','Doanh thu'],
 'Dashboard':['TÂM ĐẠO · TẾT 2027','Kết quả']
}
function setup(){
 const book=SpreadsheetApp.openById(BOOK)
 for(const [name,headers] of Object.entries(tabs)){
  const sh=book.getSheetByName(name)||book.insertSheet(name)
  if(sh.getLastRow()){
   if(JSON.stringify(sh.getRange(1,1,1,headers.length).getValues()[0])!==JSON.stringify(headers))throw Error('Tên trang đã được dùng: '+name)
   continue
  }
  sh.getRange(1,1,1,headers.length).setValues([headers]).setBackground('#781923').setFontColor('#ffffff').setFontWeight('bold')
  sh.setFrozenRows(1);sh.setRowHeight(1,38);sh.setColumnWidths(1,headers.length,155);sh.setColumnWidth(1,300)
  if(name==='Khách hàng'){sh.getRange('D2:D').setNumberFormat('@');sh.getRange('G2:G').setNumberFormat('#,##0');sh.hideColumns(13)}
  if(name==='Chi tiết')sh.getRange('E2:F').setNumberFormat('#,##0')
  if(name==='Sales'){
   sh.getRange('C2:C').setNumberFormat('@')
   sh.getRange('H2:I').setNumberFormat('#,##0')
   sh.getRange('E2:E').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Lead mới','Đã liên hệ','Đã tư vấn','Đã báo giá','Đã gửi mẫu','Chốt đơn','Không thành công']).setAllowInvalid(false).build())
  }
  if(name==='Dashboard'){
   const sep=(1.1).toLocaleString(book.getSpreadsheetLocale().replace('_','-')).includes(',')?';':','
   sh.getRange('A2:B8').setValues([
    ['Tổng yêu cầu',"=COUNTA('Khách hàng'!A2:A)"],
    ['Chưa liên hệ', '=COUNTIF(Sales!E2:E,"Lead mới")'],
    ['Tổng số bộ',"=SUM('Khách hàng'!E2:E)"],
    ['Giá trị trước chiết khấu',"=SUM('Khách hàng'!G2:G)"],
    ['Đã chốt','=COUNTIF(Sales!E2:E,"Chốt đơn")'],
    ['Tỷ lệ chốt','=IFERROR(B6/B2,0)'],
    ['Doanh thu đã chốt','=SUMIF(Sales!E2:E,"Chốt đơn",Sales!I2:I)']
   ].map(([label,formula])=>[label,formula.replace(/,/g,sep)]))
   sh.getRange('B2:B8').setNumberFormat('#,##0').setFontWeight('bold').setBackground('#f6e9e6')
   sh.getRange('B7').setNumberFormat('0.0%')
  }
 }
}
function reply_(data){return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON)}
function doGet(){return reply_({service:'tdg9'})}
function doPost(e){
 try{
  if(e.postData.contents.length>8192)return reply_({code:400})
  const input=JSON.parse(e.postData.contents),row=validate(input)
  if(!row)return reply_({code:400})
  const lock=LockService.getScriptLock()
  if(!lock.tryLock(8000))return reply_({code:503})
  try{return reply_(save_(SpreadsheetApp.openById(BOOK),row,input.utm||{}))}
  finally{lock.releaseLock()}
 }catch(err){return reply_({code:503})}
}
function safe_(s){return String(s||'').replace(/[^\p{L}\p{M}0-9 ._–-]/gu,'').trim().replace(/^[-.]+/,'').slice(0,100)}
function rows_(sh,n){const count=sh.getLastRow()-1;return count>0?sh.getRange(2,1,count,n).getValues():[]}
function save_(book,r,utm){
 const [customers,detail,sales]=Object.keys(tabs).map(n=>book.getSheetByName(n))
 const sig=Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,JSON.stringify(r),Utilities.Charset.UTF_8))
 const recent=rows_(customers,13)
 const existing=recent.find(a=>a[0]===r.id)
 if(existing&&existing[12]!==sig)return {code:409}
 if(!existing){
  if(recent.filter(a=>a[3]===r.phone&&Date.now()-Number(a[1])<600000).length>=5)return {code:429}
  const tags=['source','medium','campaign','content'].map(k=>safe_(utm[k]))
  const next=customers.getLastRow()+1
  customers.getRange(next,4).setNumberFormat('@')
  customers.getRange(next,1,1,13).setValues([[r.id,new Date(),r.name,r.phone,r.count,r.logo?'Có':'Không',r.total??'',...tags,r.lines.map(x=>x.sku+' × '+x.qty).join(' / ')||'Cần tư vấn',sig]])
 }
 const done=new Set(rows_(detail,2).filter(a=>a[0]===r.id).map(a=>String(a[1])))
 const lines=r.lines.filter(x=>!done.has(x.sku)).map(x=>[r.id,x.sku,x.name,x.qty,x.price,x.qty*x.price])
 if(lines.length){
  const n=detail.getLastRow()+1
  detail.getRange(n,2,lines.length,1).setNumberFormat('@')
  detail.getRange(n,1,lines.length,6).setValues(lines)
 }
 if(!rows_(sales,1).some(a=>a[0]===r.id)){
  const n=sales.getLastRow()+1
  sales.getRange(n,3).setNumberFormat('@')
  sales.getRange(n,1,1,5).setValues([[r.id,r.name,r.phone,'','Lead mới']])
 }
 SpreadsheetApp.flush()
 return {code:200,id:r.id,count:r.count,models:r.lines.length,logo:r.logo}
}
