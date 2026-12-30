import ExcelJS from "exceljs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export type ResourceFileInput = {
  slug: string;
  title: string;
  format: string;
  filename: string;
  body: string;
  legalDraft: boolean;
};

export async function buildResourceDownload(resource: ResourceFileInput): Promise<{
  bytes: Buffer;
  contentType: string;
  filename: string;
}> {
  if (resource.format === "pdf") {
    return {
      bytes: Buffer.from(await buildTextPdf(resource.title, resource.body, resource.legalDraft)),
      contentType: "application/pdf",
      filename: resource.filename,
    };
  }
  if (resource.format === "xlsx") {
    return {
      bytes: Buffer.from(await buildWorkbook(resource.slug, resource.title)),
      contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      filename: resource.filename,
    };
  }
  const contentType = resource.format === "csv" ? "text/csv; charset=utf-8" : "text/markdown; charset=utf-8";
  return { bytes: Buffer.from(resource.body ?? "", "utf8"), contentType, filename: resource.filename };
}

async function buildTextPdf(title: string, body: string, legalDraft: boolean): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const navy = rgb(16 / 255, 42 / 255, 67 / 255);
  const lines = wrapText(`${legalDraft ? "DRAFT — requires professional review before use.\n\n" : ""}${body}`, 92);
  let page = doc.addPage([612, 792]);
  let y = 744;
  page.drawText(title.slice(0, 80), { x: 48, y, size: 16, font: bold, color: navy });
  y -= 28;
  for (const line of lines) {
    if (y < 48) {
      page = doc.addPage([612, 792]);
      y = 744;
    }
    page.drawText(line, { x: 48, y, size: 10, font, color: navy });
    y -= 14;
  }
  return doc.save();
}

function wrapText(text: string, width: number): string[] {
  const lines: string[] = [];
  for (const raw of text.replace(/\r/g, "").split("\n")) {
    if (raw.length === 0) {
      lines.push("");
      continue;
    }
    let remaining = raw;
    while (remaining.length > width) {
      let cut = remaining.lastIndexOf(" ", width);
      if (cut < 20) cut = width;
      lines.push(remaining.slice(0, cut));
      remaining = remaining.slice(cut).trimStart();
    }
    lines.push(remaining);
  }
  return lines;
}

export const WORKBOOK_FORMULAS = {
  "first-clean-quote-worksheet": {
    labor: "B4*B5",
    cost: "B6+B7+B8",
    price: "B9/(1-B10)",
  },
  "commercial-labor-estimate": {
    hoursPerVisit: "B4/B5",
    monthlyHours: "B6*B7",
    loadedRate: "B8*(1+B9)",
    monthlyLabor: "B10*B11",
  },
  "job-cost-sheet": {
    labor: "B4*B5",
    totalCost: "B6+B7+B8+B9",
    profit: "B10-B11",
    margin: "IF(B10=0,0,B12/B10)",
  },
  "weekly-schedule-planner": {
    bookedHours: "SUM(B4:B10)",
    openHours: "B12-B13",
  },
  "production-rate-log": {
    rate: "IF(B5=0,0,B4/B5)",
    averageRate: "IF(COUNT(B4:B8)=0,0,AVERAGE(C4:C8))",
  },
  "ninety-day-cash-forecast": {
    closing: "B4+B5-B6-B7",
    nextOpening: "E4",
  },
} as const;

async function buildWorkbook(slug: string, title: string): Promise<ExcelJS.Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "CleanBid";
  const sheet = workbook.addWorksheet(title.slice(0, 28) || "Worksheet");
  sheet.getCell("A1").value = title;
  sheet.getCell("A2").value = "Editable planning sheet. Replace the sample inputs. This is not tax, legal, or accounting advice.";

  if (slug === "first-clean-quote-worksheet") {
    sheet.getCell("A4").value = "Estimated hours";
    sheet.getCell("B4").value = 4;
    sheet.getCell("A5").value = "Labor rate";
    sheet.getCell("B5").value = 28;
    sheet.getCell("A6").value = "Labor cost";
    sheet.getCell("B6").value = { formula: WORKBOOK_FORMULAS["first-clean-quote-worksheet"].labor };
    sheet.getCell("A7").value = "Supplies";
    sheet.getCell("B7").value = 12;
    sheet.getCell("A8").value = "Travel and overhead";
    sheet.getCell("B8").value = 18;
    sheet.getCell("A9").value = "Total cost";
    sheet.getCell("B9").value = { formula: WORKBOOK_FORMULAS["first-clean-quote-worksheet"].cost };
    sheet.getCell("A10").value = "Target margin";
    sheet.getCell("B10").value = 0.3;
    sheet.getCell("A11").value = "Price at target margin";
    sheet.getCell("B11").value = { formula: "B9/(1-B10)" };
  } else if (slug === "commercial-labor-estimate") {
    sheet.getCell("A4").value = "Cleanable square feet";
    sheet.getCell("B4").value = 12000;
    sheet.getCell("A5").value = "Production rate (sq ft per hour)";
    sheet.getCell("B5").value = 3000;
    sheet.getCell("A6").value = "Labor hours per visit";
    sheet.getCell("B6").value = { formula: WORKBOOK_FORMULAS["commercial-labor-estimate"].hoursPerVisit };
    sheet.getCell("A7").value = "Visits per month";
    sheet.getCell("B7").value = 20;
    sheet.getCell("A8").value = "Monthly labor hours";
    sheet.getCell("B8").value = { formula: "B6*B7" };
    sheet.getCell("A9").value = "Hourly wage";
    sheet.getCell("B9").value = 18;
    sheet.getCell("A10").value = "Burden percent";
    sheet.getCell("B10").value = 0.22;
    sheet.getCell("A11").value = "Loaded hourly cost";
    sheet.getCell("B11").value = { formula: "B9*(1+B10)" };
    sheet.getCell("A12").value = "Monthly labor cost";
    sheet.getCell("B12").value = { formula: "B8*B11" };
  } else if (slug === "job-cost-sheet") {
    sheet.getCell("A4").value = "Actual hours";
    sheet.getCell("B4").value = 5;
    sheet.getCell("A5").value = "Loaded labor rate";
    sheet.getCell("B5").value = 22;
    sheet.getCell("A6").value = "Labor cost";
    sheet.getCell("B6").value = { formula: WORKBOOK_FORMULAS["job-cost-sheet"].labor };
    sheet.getCell("A7").value = "Supplies";
    sheet.getCell("B7").value = 15;
    sheet.getCell("A8").value = "Travel";
    sheet.getCell("B8").value = 10;
    sheet.getCell("A9").value = "Allocated overhead";
    sheet.getCell("B9").value = 20;
    sheet.getCell("A10").value = "Price charged";
    sheet.getCell("B10").value = 240;
    sheet.getCell("A11").value = "Total cost";
    sheet.getCell("B11").value = { formula: WORKBOOK_FORMULAS["job-cost-sheet"].totalCost };
    sheet.getCell("A12").value = "Profit";
    sheet.getCell("B12").value = { formula: WORKBOOK_FORMULAS["job-cost-sheet"].profit };
    sheet.getCell("A13").value = "Margin";
    sheet.getCell("B13").value = { formula: WORKBOOK_FORMULAS["job-cost-sheet"].margin };
  } else if (slug === "weekly-schedule-planner") {
    sheet.getCell("A3").value = "Day";
    sheet.getCell("B3").value = "Booked hours";
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    days.forEach((day, index) => {
      sheet.getCell(`A${4 + index}`).value = day;
      sheet.getCell(`B${4 + index}`).value = index < 5 ? 6 : 0;
    });
    sheet.getCell("A12").value = "Available hours";
    sheet.getCell("B12").value = 35;
    sheet.getCell("A13").value = "Booked hours";
    sheet.getCell("B13").value = { formula: WORKBOOK_FORMULAS["weekly-schedule-planner"].bookedHours };
    sheet.getCell("A14").value = "Open hours";
    sheet.getCell("B14").value = { formula: "B12-B13" };
  } else if (slug === "production-rate-log") {
    sheet.getCell("A3").value = "Site";
    sheet.getCell("B3").value = "Cleanable sq ft";
    sheet.getCell("C3").value = "Labor hours";
    sheet.getCell("D3").value = "Sq ft per hour";
    for (let row = 4; row <= 8; row += 1) {
      sheet.getCell(`A${row}`).value = `Sample site ${row - 3}`;
      sheet.getCell(`B${row}`).value = 9000;
      sheet.getCell(`C${row}`).value = 3;
      sheet.getCell(`D${row}`).value = { formula: `IF(C${row}=0,0,B${row}/C${row})` };
    }
    sheet.getCell("A10").value = "Average rate";
    sheet.getCell("D10").value = { formula: "IF(COUNT(D4:D8)=0,0,AVERAGE(D4:D8))" };
  } else if (slug === "ninety-day-cash-forecast") {
    sheet.getCell("A3").value = "Period";
    sheet.getCell("B3").value = "Opening cash";
    sheet.getCell("C3").value = "Expected receipts";
    sheet.getCell("D3").value = "Payroll and supplies";
    sheet.getCell("E3").value = "Other costs";
    sheet.getCell("F3").value = "Closing cash";
    for (let row = 4; row <= 6; row += 1) {
      sheet.getCell(`A${row}`).value = `Month ${row - 3}`;
      sheet.getCell(`B${row}`).value = row === 4 ? 2000 : { formula: `F${row - 1}` };
      sheet.getCell(`C${row}`).value = 4500;
      sheet.getCell(`D${row}`).value = 3200;
      sheet.getCell(`E${row}`).value = 600;
      sheet.getCell(`F${row}`).value = { formula: `B${row}+C${row}-D${row}-E${row}` };
    }
  } else {
    sheet.getCell("A4").value = "No workbook layout is defined for this resource.";
  }

  sheet.getColumn(1).width = 36;
  sheet.getColumn(2).width = 22;
  return workbook.xlsx.writeBuffer();
}

export function quotePriceAtMargin(cost: number, margin: number): number {
  return cost / (1 - margin);
}

export function commercialMonthlyLabor(input: {
  squareFeet: number;
  productionRate: number;
  visits: number;
  wage: number;
  burden: number;
}): number {
  const hours = (input.squareFeet / input.productionRate) * input.visits;
  return hours * input.wage * (1 + input.burden);
}
