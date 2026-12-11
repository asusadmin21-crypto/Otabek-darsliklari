import {
  AlignmentType,
  BorderStyle,
  Document,
  LevelFormat,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx'
import type { DocModel } from './templates'

const FONT = 'Times New Roman'
const SIZE = 28 // 14pt (yarim punktlarda)
const NONE = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' }
const NO_BORDERS = { top: NONE, bottom: NONE, left: NONE, right: NONE, insideHorizontal: NONE, insideVertical: NONE }

const p = (text: string, opts: { bold?: boolean; align?: (typeof AlignmentType)[keyof typeof AlignmentType]; after?: number; size?: number; italics?: boolean } = {}) =>
  new Paragraph({
    alignment: opts.align,
    spacing: { after: opts.after ?? 0, line: 300 },
    children: [new TextRun({ text, bold: opts.bold, italics: opts.italics, size: opts.size })],
  })

/** Chegarasiz jadval qatori: ustunlarni yonma-yon joylash uchun */
const row = (cells: { text: string; align: (typeof AlignmentType)[keyof typeof AlignmentType]; bold?: boolean }[], size?: number) =>
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: NO_BORDERS,
    rows: [
      new TableRow({
        children: cells.map(
          (c) =>
            new TableCell({
              borders: NO_BORDERS,
              width: { size: Math.floor(100 / cells.length), type: WidthType.PERCENTAGE },
              children: [p(c.text, { align: c.align, bold: c.bold, size })],
            }),
        ),
      }),
    ],
  })

export function wordBlob(d: DocModel): Promise<Blob> {
  const doc = new Document({
    styles: { default: { document: { run: { font: FONT, size: SIZE } } } },
    numbering: {
      config: [
        {
          reference: 'bandlar',
          levels: [
            {
              level: 0,
              format: LevelFormat.DECIMAL,
              text: '%1.',
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 567, hanging: 360 } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: { margin: { top: 1134, bottom: 1134, left: 1701, right: 850 } }, // 20/20/30/15 mm
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: '000000', space: 4 } },
            spacing: { after: 320 },
            children: [new TextRun({ text: d.tashkilot, bold: true })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 240 },
            children: [new TextRun({ text: 'BUYRUQ', bold: true, size: 32, characterSpacing: 40 })],
          }),
          row([
            { text: d.sana, align: AlignmentType.LEFT },
            { text: `${d.shahar} sh.`, align: AlignmentType.CENTER },
            { text: `№ ${d.raqam}`, align: AlignmentType.RIGHT },
          ]),
          p('', { after: 240 }),
          p(d.mavzu, { bold: true, align: AlignmentType.CENTER, after: 320 }),
          p('BUYURAMAN:', { bold: true, after: 160 }),
          ...d.bandlar.map(
            (b) =>
              new Paragraph({
                numbering: { reference: 'bandlar', level: 0 },
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 120, line: 300 },
                children: [new TextRun(b)],
              }),
          ),
          new Paragraph({
            spacing: { before: 160, after: 800, line: 300 },
            children: [new TextRun({ text: 'Asos: ', bold: true }), new TextRun(d.asos)],
          }),
          row([
            { text: d.rahbarLavozim, align: AlignmentType.LEFT, bold: true },
            { text: d.rahbarFish, align: AlignmentType.RIGHT, bold: true },
          ]),
          p('', { after: 800 }),
          p('Buyruq bilan tanishdim:', { italics: true, after: 160, size: 24 }),
          row(
            [
              { text: `____________  ${d.xodimFish}`, align: AlignmentType.LEFT },
              { text: '«___» ____________ 20___-yil', align: AlignmentType.RIGHT },
            ],
            24,
          ),
        ],
      },
    ],
  })
  return Packer.toBlob(doc)
}
