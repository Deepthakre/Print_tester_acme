import { PRINTER, TEMPLATES, mmToDots } from './printerConfig.js';
import { cleanText, validateQr, wrapText } from './textUtils.js';

function textCommand(x, y, value, font = '2', xScale = 1, yScale = 1) {
  const text = cleanText(value);
  if (!text) return '';
  return `TEXT ${mmToDots(x)},${mmToDots(y)},"${font}",0,${xScale},${yScale},"${text}"\r\n`;
}
function qrCommand(x, y, value, cellSize = 4) {
  const qr = validateQr(value);
  return `QRCODE ${mmToDots(x)},${mmToDots(y)},L,${cellSize},A,0,M2,S7,"${qr}"\r\n`;
}
function barCommand(x, y, width, height = 0.25) {
  return `BAR ${mmToDots(x)},${mmToDots(y)},${mmToDots(width)},${Math.max(1, mmToDots(height))}\r\n`;
}
function doubleRuleCommand(x, y, width) {
  return barCommand(x, y, width, 0.2) + barCommand(x, y + 0.55, width, 0.2);
}
function wrappedCommands({ x, y, value, maxChars, lineGap, maxLines, font = '2' }) {
  const lines = wrapText(value, maxChars);
  if (lines.length > maxLines) throw new Error(`Text does not fit on the sticker: ${cleanText(value)}`);
  return lines.map((line, index) => textCommand(x, y + index * lineGap, line, font)).join('');
}

const company = [
  'Manufactured By: AcmePaints',
  'Adress :Plot no 10,opp zero degree lounge, isasani nagpur maharashtra 440019',
  'Email:info@acmepaints.com',
  'website: httsp://www.acmepaints.com/',
  'hellpline:+942217922117',
];
const productLines = (label) => [
  `QR ID : ${label.qrId}`,
  `Product Name : ${label.productName}`,
  `Item Code : ${label.itemCode}`,
  `Batch NO: ${label.batchNo}`,
  `USP NO : ${label.uspNo}`,
  `MFG Date : ${label.mfgDate}`,
  `Size/Qty:${label.sizeQty}`,
  `MRP:${label.mrp}`,
];


function footerCommands({ x, y, maxChars, lineGap, font }) {
  let commands = '';
  let cursorY = y;
  for (const item of company) {
    const lines = wrapText(item, maxChars);
    if (lines.length > 2) throw new Error(`Company footer line is too long for this sticker: ${item}`);
    for (const line of lines) {
      commands += textCommand(x, cursorY, line, font);
      cursorY += lineGap;
    }
  }
  return commands;
}

function scanLabel(label, x = 0, templateId = 'small') {
  const w = TEMPLATES[templateId].labelWidth;
  const h = TEMPLATES[templateId].labelHeight;
  const qrCell = templateId === 'small' ? 7 : 10;
  const qrApproxMm = (29 * qrCell) / PRINTER.dotsPerMM;
  const qrX = x + (w - qrApproxMm) / 2;
  const qrY = (h - qrApproxMm) / 2;
  return textCommand(x + 2, 3, 'SCAN QR CODE', '3') +
    qrCommand(qrX, qrY, label.qrValue, qrCell) +
    textCommand(x + 2, h - 7, 'PLEASE SCAN', '3');
}

function smallProductLabel(label, x) {
  const lines = productLines(label);
  let commands = textCommand(x + 2, 2, 'ACME PAINTS', '2');
  commands += doubleRuleCommand(x + 1, 6.3, 47);
  commands += qrCommand(x + 2, 11, label.qrValue, 3);
  lines.forEach((line, index) => {
    commands += wrappedCommands({ x: x + 16, y: 8.5 + index * 3.1, value: line, maxChars: 31, lineGap: 3.1, maxLines: 1, font: '1' });
  });
  commands += doubleRuleCommand(x + 1, 36.5, 47);
  // Footer retains the exact supplied strings. The long address wraps to two lines.
  let y = 39;
  for (const item of company) {
    const maxChars = 46;
    const linesForItem = wrapText(item, maxChars);
    if (linesForItem.length > 2) throw new Error(`Company footer line is too long for the 50 × 50 mm label: ${item}`);
    for (const line of linesForItem) {
      commands += textCommand(x + 1.5, y, line, '1');
      y += 1.65;
    }
  }
  return commands;
}

function mediumProductLabel(label) {
  let commands = textCommand(3, 2.5, 'ACME PAINTS', '3');
  commands += doubleRuleCommand(1, 7.8, 68);
  commands += qrCommand(3, 19, label.qrValue, 7);
  productLines(label).forEach((line, index) => {
    commands += wrappedCommands({ x: 31, y: 13 + index * 5.2, value: line, maxChars: 24, lineGap: 4, maxLines: 2, font: '2' });
  });
  commands += doubleRuleCommand(1, 56.8, 68);
  commands += footerCommands({ x: 2, y: 59, maxChars: 55, lineGap: 2.2, font: '1' });
  return commands;
}

function largeProductLabel(label) {
  let commands = textCommand(4, 4, 'ACME PAINTS', '4');
  commands += doubleRuleCommand(2, 12.8, 96);
  commands += qrCommand(6, 35, label.qrValue, 10);
  productLines(label).forEach((line, index) => {
    commands += wrappedCommands({ x: 48, y: 24 + index * 8, value: line, maxChars: 25, lineGap: 6, maxLines: 2, font: '3' });
  });
  commands += doubleRuleCommand(2, 111.8, 96);
  commands += footerCommands({ x: 4, y: 118, maxChars: 45, lineGap: 5.5, font: '2' });
  return commands;
}

function labelCommands(templateId, label, xOffset, stickerType) {
  validateQr(label.qrValue);
  if (stickerType === 'scan') return scanLabel(label, xOffset, templateId);
  if (stickerType !== 'product') throw new Error('Unsupported sticker design.');
  if (!cleanText(label.qrId) || !cleanText(label.productName)) throw new Error('QR ID and Product Name are required.');
  if (templateId === 'small') return smallProductLabel(label, xOffset);
  if (templateId === 'medium') return mediumProductLabel(label);
  if (templateId === 'large') return largeProductLabel(label);
  throw new Error('Unsupported sticker size.');
}

export function generateTSPL(templateId, labels, verticalGap, stickerType = 'product') {
  const template = TEMPLATES[templateId];
  if (!template) throw new Error('Select a valid sticker size.');
  if (!Array.isArray(labels) || labels.length === 0) throw new Error('Add at least one sticker.');
  if (!Number.isFinite(verticalGap) || verticalGap < 0 || verticalGap > 10) throw new Error('Enter the measured vertical gap (0–10 mm) for this roll before printing.');
  if (template.columns === 2 && labels.length % 2 !== 0) throw new Error('The 50 × 50 mm two-column roll needs an even number of stickers.');
  if (stickerType !== 'scan' && stickerType !== 'product') throw new Error('Select a valid sticker design.');

  let body = '';
  if (template.columns === 2) {
    for (let i = 0; i < labels.length; i += 2) {
      body += 'CLS\r\n';
      body += labelCommands(templateId, labels[i], 0, stickerType);
      body += labelCommands(templateId, labels[i + 1], template.secondLabelX, stickerType);
      body += 'PRINT 1,1\r\n';
    }
  } else {
    for (const label of labels) {
      body += 'CLS\r\n';
      body += labelCommands(templateId, label, 0, stickerType);
      body += 'PRINT 1,1\r\n';
    }
  }

  const header = [
    `SIZE ${template.mediaWidth} mm,${template.labelHeight} mm`,
    `GAP ${verticalGap} mm,0 mm`,
    'DIRECTION 1', 'REFERENCE 0,0', `SPEED ${PRINTER.speed}`,
    `DENSITY ${PRINTER.density}`, 'SET TEAR OFF',
  ].join('\r\n') + '\r\n';
  return header + body;
}
