function taoBangChietKhau(){
 const book=SpreadsheetApp.openById(BOOK)
 if(book.getSheetByName('Chiết khấu'))throw Error('Đã có tab Chiết khấu')
 const source=book.getSheetByName('Khách hàng')
 const sep=(1.1).toLocaleString(book.getSpreadsheetLocale().replace('_','-')).includes(',')?';':','
 const sheet=book.insertSheet('Chiết khấu')
 sheet.getRange('A1:F1').setValues([['Mã lead','Giá niêm yết','Cấp đối tác','Tỷ lệ','Tiền giảm','Sau giảm']]).setBackground('#781923').setFontColor('white').setFontWeight('bold')
 sheet.setFrozenRows(1);sheet.setColumnWidths(1,6,180);sheet.setColumnWidth(1,315)
 if(source.getMaxRows()>sheet.getMaxRows())sheet.insertRowsAfter(sheet.getMaxRows(),source.getMaxRows()-sheet.getMaxRows())
 const formulas=[
 "='Khách hàng'!A2:A",
 "=IF('Khách hàng'!G2:G=\"\",\"\",'Khách hàng'!G2:G)",
 '=IF(A2:A="","",IF(B2:B="","Cần tư vấn",IF(B2:B>=300000000,"Báo giá riêng",IF(D2:D=0,"Giá niêm yết",IF(D2:D=30%,"Khách sỉ",IF(D2:D=40%,"Đại lý",IF(D2:D=45%,"Đại lý cấp 1",IF(D2:D=50%,"Nhà phân phối mức 1","Nhà phân phối mức 2"))))))))',
 '=IF((B2:B="")+(B2:B>=300000000),"",IF(B2:B<5000000,0,IF(B2:B<10000000,30%,IF(B2:B<30000000,40%,IF(B2:B<100000000,45%,IF(B2:B<200000000,50%,55%))))))',
 '=IF(ISNUMBER(D2:D),ROUND(B2:B*D2:D,0),"")',
 '=IF(ISNUMBER(D2:D),B2:B-E2:E,"")'
 ]
 sheet.getRange('A2:F2').setFormulas([formulas.map(f=>'=ARRAYFORMULA('+f.slice(1).replace(/,/g,sep)+')')])
 sheet.getRange('B2:B').setNumberFormat('#,##0');sheet.getRange('D2:D').setNumberFormat('0%');sheet.getRange('E2:F').setNumberFormat('#,##0')
}
