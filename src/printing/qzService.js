import qz from 'qz-tray';

let configured = false;
let connectPromise = null;

export function configureQZSecurity() {
  if (configured) return;
  qz.security.setCertificatePromise((resolve, reject) => {
    fetch('/certificates/digital-certificate.txt', { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('QZ digital certificate was not found.');
        resolve(await response.text());
      })
      .catch(reject);
  });

  qz.security.setSignatureAlgorithm('SHA512');
  qz.security.setSignaturePromise((toSign) => (resolve, reject) => {
    fetch('http://127.0.0.1:3001/api/printer/sign', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: toSign,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error('Local signing service rejected the request.');
        resolve((await response.text()).trim());
      })
      .catch(reject);
  });
  configured = true;
}

export async function connectQZ() {
  configureQZSecurity();
  if (qz.websocket.isActive()) return true;
  if (!connectPromise) {
    connectPromise = qz.websocket.connect().catch((error) => {
      connectPromise = null;
      throw error;
    });
  }
  try {
    await connectPromise;
    return true;
  } finally {
    if (!qz.websocket.isActive()) connectPromise = null;
  }
}

export async function findPrinter() {
  await connectQZ();
  const printers = await qz.printers.find();
  const match = printers.find((name) => name.toLowerCase().includes('ttp-244 pro'));
  if (!match) throw new Error('TSC TTP-244 Pro was not found. Check USB, driver and printer power.');
  return match;
}

export async function printTSPL(printerName, commands) {
  await connectQZ();
  const config = qz.configs.create(printerName, { encoding: 'UTF-8' });
  return qz.print(config, [{ type: 'raw', format: 'command', flavor: 'plain', data: commands }]);
}
