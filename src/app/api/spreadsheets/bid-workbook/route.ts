import ExcelJS from "exceljs";

export async function GET() {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Bid");
  sheet.addRow(["Cleanable sq ft", 12000]);
  sheet.addRow(["Production rate", 3000]);
  sheet.addRow(["Labor hours", { formula: "B1/B2" }]);
  sheet.addRow(["Labor rate", 18]);
  sheet.addRow(["Burden %", 0.22]);
  sheet.addRow(["Labor cost", { formula: "B3*B4*(1+B5)" }]);
  sheet.addRow(["Visits per month", 20]);
  sheet.addRow(["Monthly labor", { formula: "B6*B7" }]);
  const buffer = await workbook.xlsx.writeBuffer();
  return new Response(Buffer.from(buffer), {
    headers: {
      "content-type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "content-disposition": "attachment; filename=cleanbid-bid-workbook.xlsx",
    },
  });
}
