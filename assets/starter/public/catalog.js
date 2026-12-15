const items=[
[18,'Gia Đạo Tam Nghi',686,'Hồng trà hoặc Lục trà cổ thụ 100 năm cùng 3 chén nón sứ Cảnh Đức Trấn.'],
[17,'Tam Tài Khởi Vận',868,'Một hộp Hồng trà cổ thụ, 1 chén khải và 3 chén quân.'],
[16,'Nhất Khí Thanh Tân',796,'Một hộp Lục trà cổ thụ và 1 chén Thiên Mục Kiến Trản.'],
[15,'Phổ Nhĩ Nghênh Xuân',2586,'Cặp Phổ Nhĩ sống – chín 100 g, 1 dao trà và 1 chén Thiên Mục Kiến Trản.'],
[10,'Dưỡng Sinh Mùa Xuân',1068,'Hộp quà phối 6 hộp trà thảo mộc, kèm túi xách.'],
[7,'Dưỡng Nhan Mùa Xuân',1276,'Hộp quà phối 6 hộp trà từ bộ Bảo Bối Giai Nhân, kèm túi xách.']]
for(let i of [9,8,13]) (i===13?['Cà Gai Leo Rau Má','Búp Ổi Thìa Canh','Đinh Lăng Lạc Tiên','Tía Tô Tầm Bóp']:['Mặt Hoa Da Phấn','Óng Mượt Như Tơ','Thắt Đáy Lưng Ong']).forEach((n,j)=>items.push([i+'-'+j,n,i===9?896:i===8?1276:1080,i===9?'Bản túi giấy, kèm thiệp và bưu thiếp.':'Bản hộp quà, kèm túi xách, thiệp và bưu thiếp.']))


if(typeof module!=='undefined')module.exports=items
