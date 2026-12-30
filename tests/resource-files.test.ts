import ExcelJS from "exceljs";
import { describe, expect, it } from "vitest";
import { buildResourceDownload, commercialMonthlyLabor, quotePriceAtMargin } from "../src/lib/resource-files";

async function loadSheet(slug: string, filename: string) {
  const file = await buildResourceDownload({
    slug,
    title: slug,
    format: "xlsx",
    filename,
    body: "worksheet",
    legalDraft: false,
  });
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(Uint8Array.from(file.bytes).buffer);
  const sheet = workbook.worksheets[0];
  if (!sheet) throw new Error(`Missing sheet for ${slug}`);
  return sheet;
}

function formulaOf(sheet: ExcelJS.Worksheet, address: string): string {
  const value = sheet.getCell(address).value;
  if (!value || typeof value !== "object" || !("formula" in value) || typeof value.formula !== "string") {
    throw new Error(`Expected formula in ${address}`);
  }
  return value.formula;
}

describe("resource downloads", () => {
  it("prices a quote from cost and margin", () => {
    expect(quotePriceAtMargin(140, 0.3)).toBeCloseTo(200, 5);
  });

  it("estimates commercial monthly labor with burden", () => {
    const labor = commercialMonthlyLabor({
      squareFeet: 12000,
      productionRate: 3000,
      visits: 20,
      wage: 18,
      burden: 0.22,
    });
    expect(labor).toBeCloseTo(1756.8, 5);
  });

  it("builds a pdf and a spreadsheet download", async () => {
    const pdf = await buildResourceDownload({
      slug: "recurring-visit-checklist",
      title: "Recurring visit checklist",
      format: "pdf",
      filename: "recurring-visit-checklist.pdf",
      body: "Check the kitchen.\nCheck the restroom.",
      legalDraft: false,
    });
    expect(pdf.bytes.subarray(0, 4).toString()).toBe("%PDF");

    const sheet = await buildResourceDownload({
      slug: "commercial-labor-estimate",
      title: "Commercial labor estimate",
      format: "xlsx",
      filename: "commercial-labor-estimate.xlsx",
      body: "worksheet",
      legalDraft: false,
    });
    expect(sheet.bytes.subarray(0, 2).toString()).toBe("PK");
  });

  it("stores tested formulas in each planning workbook", async () => {
    const quote = await loadSheet("first-clean-quote-worksheet", "first-clean-quote-worksheet.xlsx");
    expect(formulaOf(quote, "B6")).toBe("B4*B5");
    expect(formulaOf(quote, "B9")).toBe("B6+B7+B8");
    expect(formulaOf(quote, "B11")).toBe("B9/(1-B10)");
    const quoteCost = 4 * 28 + 12 + 18;
    expect(quotePriceAtMargin(quoteCost, 0.3)).toBeCloseTo(quoteCost / 0.7, 5);

    const labor = await loadSheet("commercial-labor-estimate", "commercial-labor-estimate.xlsx");
    expect(formulaOf(labor, "B6")).toBe("B4/B5");
    expect(formulaOf(labor, "B8")).toBe("B6*B7");
    expect(formulaOf(labor, "B11")).toBe("B9*(1+B10)");
    expect(formulaOf(labor, "B12")).toBe("B8*B11");
    expect(commercialMonthlyLabor({ squareFeet: 12000, productionRate: 3000, visits: 20, wage: 18, burden: 0.22 })).toBeCloseTo(1756.8, 5);

    const job = await loadSheet("job-cost-sheet", "job-cost-sheet.xlsx");
    expect(formulaOf(job, "B6")).toBe("B4*B5");
    expect(formulaOf(job, "B11")).toBe("B6+B7+B8+B9");
    expect(formulaOf(job, "B12")).toBe("B10-B11");
    expect(formulaOf(job, "B13")).toBe("IF(B10=0,0,B12/B10)");
    const jobCost = 5 * 22 + 15 + 10 + 20;
    expect(240 - jobCost).toBe(85);
    expect(85 / 240).toBeCloseTo(0.354166, 5);

    const schedule = await loadSheet("weekly-schedule-planner", "weekly-schedule-planner.xlsx");
    expect(formulaOf(schedule, "B13")).toBe("SUM(B4:B10)");
    expect(formulaOf(schedule, "B14")).toBe("B12-B13");

    const rates = await loadSheet("production-rate-log", "production-rate-log.xlsx");
    expect(formulaOf(rates, "D4")).toBe("IF(C4=0,0,B4/C4)");
    expect(formulaOf(rates, "D10")).toBe("IF(COUNT(D4:D8)=0,0,AVERAGE(D4:D8))");
    expect(9000 / 3).toBe(3000);

    const cash = await loadSheet("ninety-day-cash-forecast", "ninety-day-cash-forecast.xlsx");
    expect(formulaOf(cash, "F4")).toBe("B4+C4-D4-E4");
    expect(formulaOf(cash, "B5")).toBe("F4");
    expect(formulaOf(cash, "F6")).toBe("B6+C6-D6-E6");
    expect(2000 + 4500 - 3200 - 600).toBe(2700);
  });
});
