import pdfMake from 'pdfmake/build/pdfmake'
import * as pdfFonts from 'pdfmake/build/vfs_fonts'
import type { TDocumentDefinitions } from 'pdfmake/interfaces'
import type { DocModel } from './templates'

// vfs_fonts eksport shakli versiyaga qarab farq qiladi
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fonts: any = pdfFonts
;(pdfMake as unknown as { vfs: unknown }).vfs =
  fonts.pdfMake?.vfs ?? fonts.default?.pdfMake?.vfs ?? fonts.default ?? fonts

function definition(d: DocModel): TDocumentDefinitions {
  return {
    pageSize: 'A4',
    pageMargins: [85, 57, 42, 57], // 30mm / 20mm / 15mm / 20mm
    defaultStyle: { font: 'Roboto', fontSize: 12, lineHeight: 1.3 },
    content: [
      { text: d.tashkilot, bold: true, alignment: 'center', fontSize: 13 },
      {
        canvas: [{ type: 'line', x1: 0, y1: 4, x2: 468, y2: 4, lineWidth: 1 }],
        margin: [0, 2, 0, 16],
      },
      { text: 'BUYRUQ', bold: true, alignment: 'center', fontSize: 16, characterSpacing: 2 },
      {
        columns: [
          { text: d.sana, width: '*' },
          { text: `${d.shahar} sh.`, width: '*', alignment: 'center' },
          { text: `№ ${d.raqam}`, width: '*', alignment: 'right' },
        ],
        margin: [0, 12, 0, 20],
      },
      { text: d.mavzu, bold: true, alignment: 'center', margin: [0, 0, 0, 16] },
      { text: 'BUYURAMAN:', bold: true, margin: [0, 0, 0, 8] },
      {
        ol: d.bandlar.map((b) => ({ text: b, alignment: 'justify', margin: [0, 0, 0, 6] })),
        margin: [20, 0, 0, 10],
      },
      { text: [{ text: 'Asos: ', bold: true }, d.asos], margin: [0, 6, 0, 40] },
      {
        columns: [
          { text: d.rahbarLavozim, bold: true, width: '*' },
          { text: d.rahbarFish, bold: true, width: '*', alignment: 'right' },
        ],
      },
      {
        margin: [0, 50, 0, 0],
        fontSize: 11,
        stack: [
          { text: 'Buyruq bilan tanishdim:', italics: true },
          {
            columns: [
              { text: `____________  ${d.xodimFish}`, width: '*' },
              { text: '«___» ____________ 20___-yil', width: 'auto' },
            ],
            margin: [0, 8, 0, 0],
          },
        ],
      },
    ],
  }
}

export function pdfBlob(d: DocModel): Promise<Blob> {
  return new Promise((resolve) => pdfMake.createPdf(definition(d)).getBlob(resolve))
}
