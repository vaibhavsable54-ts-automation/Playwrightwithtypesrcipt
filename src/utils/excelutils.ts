import XLSX from 'xlsx';

export class ExcelHelper {

    static readExcel(filePath: string, sheetName?: string): Record<string, string>[] {

        const workbook = XLSX.readFile(filePath);

        const sheet = workbook.Sheets[sheetName || workbook.SheetNames[0]];

        return XLSX.utils.sheet_to_json<Record<string, string>>(sheet, {
            defval: ""
            // Use defval to ignore the blank values in Excel file.
            // This will consider empty cells as blank strings instead of undefined.
        });
    }
}