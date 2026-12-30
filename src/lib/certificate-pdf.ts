import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import QRCode from "qrcode";

export async function buildCertificatePdf(input: {
  displayName: string;
  courseTitle: string;
  issuedAt: string;
  publicId: string;
  verifyUrl: string;
}): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([792, 612]);
  const serif = await doc.embedFont(StandardFonts.TimesRoman);
  const serifBold = await doc.embedFont(StandardFonts.TimesRomanBold);
  const sans = await doc.embedFont(StandardFonts.Helvetica);
  const navy = rgb(16 / 255, 42 / 255, 67 / 255);
  const blue = rgb(37 / 255, 99 / 255, 235 / 255);
  const green = rgb(16 / 255, 185 / 255, 129 / 255);

  page.drawRectangle({ x: 24, y: 24, width: 744, height: 564, borderColor: navy, borderWidth: 2 });
  page.drawRectangle({ x: 32, y: 32, width: 728, height: 548, borderColor: blue, borderWidth: 0.6 });
  page.drawText("CLEANBID", { x: 56, y: 540, size: 14, font: sans, color: blue });
  page.drawText("Certificate of completion", { x: 56, y: 490, size: 28, font: serifBold, color: navy });
  page.drawText("This confirms that", { x: 56, y: 450, size: 12, font: serif, color: navy });
  page.drawText(input.displayName, { x: 56, y: 414, size: 26, font: serifBold, color: navy });
  page.drawText("completed the written course", { x: 56, y: 380, size: 12, font: serif, color: navy });
  page.drawText(input.courseTitle, { x: 56, y: 348, size: 18, font: serifBold, color: navy });
  page.drawText(`Issued ${input.issuedAt}`, { x: 56, y: 310, size: 12, font: sans, color: navy });
  page.drawText(`Certificate ID ${input.publicId}`, { x: 56, y: 290, size: 12, font: sans, color: navy });
  page.drawText("This is a CleanBid certificate of completion.", { x: 56, y: 120, size: 10, font: sans, color: navy });
  page.drawText("It is not a government license, accreditation, or permission to operate.", {
    x: 56,
    y: 104,
    size: 10,
    font: sans,
    color: navy,
  });
  page.drawRectangle({ x: 56, y: 150, width: 180, height: 4, color: green });

  const qrDataUrl = await QRCode.toDataURL(input.verifyUrl, { margin: 1, width: 180 });
  const qrBytes = Buffer.from(qrDataUrl.split(",")[1] ?? "", "base64");
  const qr = await doc.embedPng(qrBytes);
  page.drawImage(qr, { x: 580, y: 80, width: 140, height: 140 });
  page.drawText("Scan to verify", { x: 600, y: 64, size: 9, font: sans, color: navy });
  return doc.save();
}

export async function buildQuotePdf(input: {
  businessName: string;
  clientName: string;
  lines: { label: string; amount: string }[];
  total: string;
  notes: string;
}): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([612, 792]);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const navy = rgb(16 / 255, 42 / 255, 67 / 255);
  page.drawText(input.businessName || "Cleaning quotation", { x: 48, y: 740, size: 18, font: bold, color: navy });
  page.drawText(`Prepared for ${input.clientName || "Client"}`, { x: 48, y: 716, size: 12, font, color: navy });
  let y = 680;
  for (const line of input.lines) {
    page.drawText(line.label, { x: 48, y, size: 11, font, color: navy });
    page.drawText(line.amount, { x: 460, y, size: 11, font, color: navy });
    y -= 20;
  }
  page.drawText(`Total ${input.total}`, { x: 48, y: y - 12, size: 14, font: bold, color: navy });
  page.drawText(input.notes.slice(0, 400), { x: 48, y: y - 48, size: 10, font, color: navy });
  page.drawText("Estimate only. Confirm scope, taxes, and terms before accepting work.", {
    x: 48,
    y: 48,
    size: 9,
    font,
    color: navy,
  });
  return doc.save();
}
