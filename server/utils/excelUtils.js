const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

function updateExcelSheet(data) {
  const {
    course, subject, semester, division,
    date, presentRolls, enrollStart, enrollEnd
  } = data;

  const fileName = `${course}_${subject}_${semester}_${division}.xlsx`;
  const filePath = path.join(__dirname, '../excel', fileName);

  let workbook, worksheet;

  const start = parseInt(enrollStart);
  const end = parseInt(enrollEnd);
  const allRolls = Array.from({ length: end - start + 1 }, (_, i) => String(start + i));

  if (fs.existsSync(filePath)) {
    workbook = XLSX.readFile(filePath);
    worksheet = workbook.Sheets[workbook.SheetNames[0]];
  } else {
    workbook = XLSX.utils.book_new();
    const header = ['Roll No'];
    worksheet = XLSX.utils.aoa_to_sheet([header, ...allRolls.map(r => [r])]);
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance');
  }

  const sheetRange = XLSX.utils.decode_range(worksheet['!ref']);
  const dateColumnIndex = sheetRange.e.c + 1;
  const colLetter = XLSX.utils.encode_col(dateColumnIndex);

  worksheet[`${colLetter}1`] = { t: 's', v: date };

  for (let i = 0; i < allRolls.length; i++) {
    const roll = allRolls[i];
    const isPresent = presentRolls.includes(roll);
    const cellAddress = `${colLetter}${i + 2}`;
    worksheet[cellAddress] = { t: 's', v: isPresent ? 'P' : 'A' };
  }

  worksheet['!ref'] = XLSX.utils.encode_range({
    s: { c: 0, r: 0 },
    e: { c: dateColumnIndex, r: allRolls.length + 1 }
  });

  XLSX.writeFile(workbook, filePath);
}
module.exports = updateExcelSheet;
