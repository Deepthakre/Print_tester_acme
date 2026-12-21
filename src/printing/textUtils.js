export function cleanText(value = '') {
  // Built-in TSPL fonts are treated as ASCII in this starter project.
  return String(value)
    .normalize('NFKD')
    .replace(/[^\x20-\x7E]/g, '')
    .replace(/["\\]/g, ' ')
    .replace(/[\r\n\x00-\x1F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function validateQr(value) {
  const text = String(value ?? '').trim();
  if (!text) throw new Error('Every sticker needs QR data.');
  if (/["\r\n\x00-\x1F\x7F]/.test(text)) {
    throw new Error('QR data cannot contain quotes or control characters.');
  }
  if (text.length > 180) {
    throw new Error('QR data is too long for the tested starter layout (maximum 180 characters). Use a short URL or unique ID.');
  }
  return text;
}

export function wrapText(value, maxChars) {
  const words = cleanText(value).split(' ').filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    if (word.length > maxChars) {
      if (line) lines.push(line);
      line = '';
      for (let i = 0; i < word.length; i += maxChars) lines.push(word.slice(i, i + maxChars));
      continue;
    }
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxChars) {
      lines.push(line);
      line = word;
    } else line = candidate;
  }
  if (line) lines.push(line);
  return lines;
}
