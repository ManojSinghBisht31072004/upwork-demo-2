import { Product } from '@/types';
import { BRAND_INFO } from '@/data/brand';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (char) => {
      if (char === '×') return 'x';
      if (char === '—' || char === '–') return '-';
      if (char === '°') return ' deg ';
      if (char === '²') return '2';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function buildValidPdfBlob(lines: { text: string; size: number; bold?: boolean; gap?: number }[]): Blob {
  const ops: string[] = [];
  let y = 760;

  // Header hairline
  ops.push('0.647 0.545 0.408 RG');
  ops.push('1 w');
  ops.push('54 785 m 558 785 l S');
  ops.push('0.141 0.141 0.129 rg');

  for (const line of lines) {
    if (y < 64) break;
    const font = line.bold ? 'F2' : 'F1';
    ops.push(`BT /${font} ${line.size} Tf 54 ${y} Td (${escapePdfText(line.text)}) Tj ET`);
    y -= line.gap ?? line.size + 8;
  }

  // Footer hairline
  ops.push('0.667 0.651 0.620 RG');
  ops.push('0.5 w');
  ops.push('54 52 m 558 52 l S');
  ops.push('0.40 0.39 0.37 rg');
  ops.push('BT /F1 8 Tf 54 38 Td (AURELIA SURFACES | Demonstration Architectural Specification Sheet — Sample Data Only) Tj ET');

  const streamContent = ops.join('\n');
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadProductDatasheet(product: Product) {
  const lines = [
    { text: BRAND_INFO.name, size: 11, bold: true, gap: 16 },
    { text: `TECHNICAL DATASHEET — ${product.name.toUpperCase()}`, size: 18, bold: true, gap: 24 },
    { text: `Collection: ${product.collectionName}  |  Category: ${product.category}`, size: 10, gap: 16 },
    { text: `Material Class: ${product.material}  |  Color Tone: ${product.color}`, size: 10, gap: 22 },
    { text: 'ARCHITECTURAL OVERVIEW', size: 11, bold: true, gap: 16 },
    { text: product.shortDescription.slice(0, 92), size: 9.5, gap: 13 },
    { text: product.shortDescription.slice(92, 184) || ' ', size: 9.5, gap: 20 },
    { text: 'DIMENSIONAL & SURFACE OPTIONS', size: 11, bold: true, gap: 16 },
    { text: `Available Formats: ${product.sizes.join(', ')}`, size: 9.5, gap: 14 },
    { text: `Available Finishes: ${product.finishes.join(', ')}`, size: 9.5, gap: 14 },
    { text: `Nominal Thickness: ${product.thickness}`, size: 9.5, gap: 14 },
    { text: `Recommended Applications: ${product.applications.join(', ')}`, size: 9.5, gap: 22 },
    { text: 'ISO TECHNICAL PERFORMANCE (SAMPLE SPECIFICATION)', size: 11, bold: true, gap: 18 },
    { text: `Water Absorption: ${product.specs.waterAbsorption}`, size: 9.5, gap: 14 },
    { text: `Breaking Strength: ${product.specs.breakingStrength}`, size: 9.5, gap: 14 },
    { text: `Slip Resistance: ${product.specs.slipResistance}`, size: 9.5, gap: 14 },
    { text: `Abrasion Resistance: ${product.specs.abrasionResistance}`, size: 9.5, gap: 14 },
    { text: `Frost Resistance: ${product.specs.frostResistance}`, size: 9.5, gap: 14 },
    { text: `Chemical Resistance: ${product.specs.chemicalResistance}`, size: 9.5, gap: 14 },
    { text: `Edge Calibration: ${product.specs.rectifiedEdge}`, size: 9.5, gap: 14 },
    { text: `Shade Variation: ${product.specs.variationShade}`, size: 9.5, gap: 24 },
    { text: 'SPECIFICATION SUPPORT (DEMO)', size: 11, bold: true, gap: 16 },
    { text: `Concierge: ${BRAND_INFO.demoEmail}  |  Tel: ${BRAND_INFO.demoPhone}`, size: 9.5, gap: 14 },
    { text: `Showroom: ${BRAND_INFO.demoShowroomAddress}`, size: 9.5, gap: 14 },
  ];

  const blob = buildValidPdfBlob(lines);
  triggerDownload(blob, `aurelia-${product.slug}-technical-datasheet.pdf`);
}

export function downloadBrandCatalogue(scopeTitle = 'Architectural Surfaces Catalogue 2026', subtitle = 'Complete Porcelain, Ceramic, Vitrified & Large-Format Slab Index') {
  const lines = [
    { text: BRAND_INFO.name, size: 11, bold: true, gap: 16 },
    { text: scopeTitle.toUpperCase(), size: 17, bold: true, gap: 22 },
    { text: subtitle, size: 10, gap: 24 },
    { text: 'COLLECTIONS OVERVIEW', size: 11, bold: true, gap: 16 },
    { text: '01. Calacatta Collection — Warm ivory grounds with amber-gold veining (120x278 cm)', size: 9.5, gap: 14 },
    { text: '02. Statuario Collection — Crisp architectural white with pewter veining (160x320 cm)', size: 9.5, gap: 14 },
    { text: '03. Travertine Collection — Vein-cut & cross-cut sedimentary stone (10 mm & 20 mm)', size: 9.5, gap: 14 },
    { text: '04. Pietra Collection — Charcoal & Nero vitrified surfaces for high traffic', size: 9.5, gap: 14 },
    { text: '05. Concrete Collection — Monolithic architectural cement porcelain (R10/R11)', size: 9.5, gap: 14 },
    { text: '06. Onyx Collection — Luminous alabaster and jewel-toned feature slabs', size: 9.5, gap: 14 },
    { text: '07. Terrazzo Collection — Full-body Venetian mineral aggregate porcelain', size: 9.5, gap: 14 },
    { text: '08. Wood Essence Collection — Waterproof walnut & oak porcelain planks (20x120 cm)', size: 9.5, gap: 14 },
    { text: '09. Minimal Stone Collection — Matte limestone & chalk ceramic wall planes', size: 9.5, gap: 24 },
    { text: 'TRADE & INTERNATIONAL SPECIFICATION DESK (DEMONSTRATION)', size: 11, bold: true, gap: 16 },
    { text: `Email: ${BRAND_INFO.demoEmail}  |  Tel: ${BRAND_INFO.demoPhone}`, size: 9.5, gap: 14 },
    { text: `Address: ${BRAND_INFO.demoShowroomAddress}`, size: 9.5, gap: 14 },
    { text: 'Note: This PDF is a client-side generated demonstration catalogue document.', size: 9, gap: 14 },
  ];

  const blob = buildValidPdfBlob(lines);
  triggerDownload(blob, 'aurelia-surfaces-catalogue-2026-demo.pdf');
}
