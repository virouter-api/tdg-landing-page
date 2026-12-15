const tiers=[
 [5000000,30,'Khách sỉ'],
 [10000000,40,'Đại lý'],
 [30000000,45,'Đại lý cấp 1'],
 [100000000,50,'Nhà phân phối mức 1'],
 [200000000,55,'Nhà phân phối mức 2']
]
function quote(gross){
 if(gross==null||gross>=300000000)return {gross,rank:gross==null?'Cần tư vấn':'Báo giá riêng',rate:null,saving:null,net:null}
 const [,rate,rank]=tiers.filter(t=>gross>=t[0]).pop()||[0,0,'Giá niêm yết']
 const saving=Math.round(gross*rate/100)
 return {gross,rank,rate,saving,net:gross-saving}
}
function quoteText(gross){
 const q=quote(gross),fmt=n=>n.toLocaleString('vi-VN')+'đ'
 if(gross==null)return 'Chọn mẫu để tạm tính giá.'
 const base='Giá niêm yết: '+fmt(gross)
 if(q.rate===null)return base+'\nĐơn từ 300 triệu · Liên hệ báo giá riêng.'
 if(!q.rate)return base+'\nThêm '+fmt(5000000-gross)+' để nhận chiết khấu 30%.'
 return base+'\n'+q.rank+' · Giảm '+q.rate+'%: −'+fmt(q.saving)+'\nSau chiết khấu: '+fmt(q.net)
}
if(typeof module!=='undefined')module.exports={quote,quoteText}
