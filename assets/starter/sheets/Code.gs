const catalog=[[18,"Gia Đạo Tam Nghi",686,"Hồng trà hoặc Lục trà cổ thụ 100 năm cùng 3 chén nón sứ Cảnh Đức Trấn."],[17,"Tam Tài Khởi Vận",868,"Một hộp Hồng trà cổ thụ, 1 chén khải và 3 chén quân."],[16,"Nhất Khí Thanh Tân",796,"Một hộp Lục trà cổ thụ và 1 chén Thiên Mục Kiến Trản."],[15,"Phổ Nhĩ Nghênh Xuân",2586,"Cặp Phổ Nhĩ sống – chín 100 g, 1 dao trà và 1 chén Thiên Mục Kiến Trản."],[10,"Dưỡng Sinh Mùa Xuân",1068,"Hộp quà phối 6 hộp trà thảo mộc, kèm túi xách."],[7,"Dưỡng Nhan Mùa Xuân",1276,"Hộp quà phối 6 hộp trà từ bộ Bảo Bối Giai Nhân, kèm túi xách."],["9-0","Mặt Hoa Da Phấn",896,"Bản túi giấy, kèm thiệp và bưu thiếp."],["9-1","Óng Mượt Như Tơ",896,"Bản túi giấy, kèm thiệp và bưu thiếp."],["9-2","Thắt Đáy Lưng Ong",896,"Bản túi giấy, kèm thiệp và bưu thiếp."],["8-0","Mặt Hoa Da Phấn",1276,"Bản hộp quà, kèm túi xách, thiệp và bưu thiếp."],["8-1","Óng Mượt Như Tơ",1276,"Bản hộp quà, kèm túi xách, thiệp và bưu thiếp."],["8-2","Thắt Đáy Lưng Ong",1276,"Bản hộp quà, kèm túi xách, thiệp và bưu thiếp."],["13-0","Cà Gai Leo Rau Má",1080,"Bản hộp quà, kèm túi xách, thiệp và bưu thiếp."],["13-1","Búp Ổi Thìa Canh",1080,"Bản hộp quà, kèm túi xách, thiệp và bưu thiếp."],["13-2","Đinh Lăng Lạc Tiên",1080,"Bản hộp quà, kèm túi xách, thiệp và bưu thiếp."],["13-3","Tía Tô Tầm Bóp",1080,"Bản hộp quà, kèm túi xách, thiệp và bưu thiếp."]]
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
