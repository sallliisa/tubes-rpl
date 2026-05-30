import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const inputPath = "/Users/gamer/Documents/school/rpl/tubes-uas/test_plan.xlsx";
const input = await FileBlob.load(inputPath);
const workbook = await SpreadsheetFile.importXlsx(input);

console.log("=== HELP ===");
console.log(workbook.help("range.values"));

for (const sheetName of ["Tabel 3", "Tabel 4", "SKPL"]) {
  const sheet = workbook.worksheets.items.find((ws) => ws.name === sheetName);
  console.log(`=== ${sheetName} ===`);
  console.log(`sheetId=${sheet.sheetId}`);

  const table = await workbook.inspect({
    kind: "table",
    range: `${sheetName}!A1:H40`,
    include: "values,formulas",
    tableMaxRows: 40,
    tableMaxCols: 8,
  });
  console.log(table.ndjson);
}
