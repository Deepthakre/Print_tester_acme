# ACME PAINTS QR Sticker Printer — TSC TTP-244 Pro

React + Vite sticker printing project for direct raw TSPL output through QZ Tray to the TSC TTP-244 Pro thermal printer. Normal printer and PDF printing are not supported.

## Sticker designs

### 1. QR scan sticker

- Heading: `SCAN QR CODE`
- Large centered QR code
- Footer text: `PLEASE SCAN`
- Available on the selected sticker size.

### 2. Product information sticker

The product label contains the heading `ACME PAINTS`, a double-line divider, a QR code on the left, eight product fields on the right, a second double-line divider, and the fixed company footer.

Product fields are individually editable for every sticker:

- QR ID
- Product Name
- Item Code
- Batch NO
- USP NO
- MFG Date
- Size/Qty
- MRP
- QR value / URL encoded in the QR code

The company footer is fixed and preserved exactly as supplied:

- `Manufactured By: AcmePaints`
- `Adress :Plot no 10,opp zero degree lounge, isasani nagpur maharashtra 440019`
- `Email:info@acmepaints.com`
- `website: httsp://www.acmepaints.com/`
- `hellpline:+942217922117`

The 50 × 50 mm product label uses the approved compact layout: QR on the left, all product details on the right, and the full company footer below. Very small print is required to retain all supplied content. Check legibility on a real print before production.

## Supported media

| Selection | Label size | Media width | Columns | Horizontal gap |
|---|---:|---:|---:|---:|
| Small | 50 × 50 mm | 102 mm | 2 | 2 mm |
| Medium | 100 × 70 mm | 100 mm | 1 | 0 mm |
| Large | 100 × 150 mm | 100 mm | 1 | 0 mm |

The 50 × 50 mm roll is a two-column roll. The number of labels must be even to complete each physical row.

## Prepare for the TSC TTP-244 Pro

Requirements:

- Windows PC and TSC TTP-244 Pro
- Correct TSC Windows printer driver
- QZ Tray installed and running: https://qz.io/download/
- Node.js 18 or newer
- Correct roll loaded and media sensor calibrated

### QZ Tray signing setup

QZ Tray trusted signing is required for silent printing. Do not disable QZ security and do not put the private key in browser/public code.

1. Follow QZ Tray's official certificate/signing setup: https://qz.io/docs/signing
2. Put the public certificate text in `public/certificates/digital-certificate.txt`.
3. Put the matching private PEM key in `server/certificates/private-key.pem`.
4. Keep the private key out of source control. `.gitignore` excludes it.
5. Protect the signing endpoint with application authentication before production use. The sample local signing service binds only to `127.0.0.1` and allows the local Vite development origins.

The certificate file included in this project is a placeholder, not a valid trusted certificate. Replace it and provide its matching private key before using QZ trusted printing.

### Start the application

Open two terminals in the project folder.

Terminal 1:

```bash
npm run server
```

Terminal 2:

```bash
npm run dev
```

Open `http://127.0.0.1:5173`, start QZ Tray, and click **Connect printer**. The application is configured for the TSC TTP-244 Pro thermal printer only.

### Calibrate and test

The vertical gap between successive labels has not been measured. The app intentionally blocks thermal printing until the measured feed-direction gap is entered for the selected roll. Do not assume the 2 mm horizontal gap is also the vertical gap.

1. Load the selected roll and calibrate its gap/black-mark sensor as appropriate.
2. Measure the feed-direction gap between consecutive label rows.
3. Enter that measured vertical gap in millimetres.
4. Print one or two test labels first.
5. Scan the QR and check text size, position, darkness, feed and registration.
6. Adjust TSPL coordinates/font sizing if required for the actual stock/printer.
7. Only then print a larger batch.

The TSPL product layout uses the configured fields and supplied footer. Built-in TSPL fonts are used; Hindi, Marathi and other Unicode text need a bitmap/font-rendering implementation. Very small 50 × 50 mm footer text must be checked on the real thermal label.

## Build

```bash
npm run build
```

## Important limitations

- Dependency installation/build was not completed in the preparation environment; run `npm install` and `npm run build` on your machine to verify the local environment.
- The printer has not been physically tested. The TSPL positions and font sizes are starter values and require a real-printer calibration print.
- QZ print success means the job was handed to the print system; it does not prove that the physical label printed correctly.
- QR payloads are limited to 180 characters in the starter generator. Prefer a short unique ID or URL.
- For production, add authentication, audit logging, print-job retries/duplicate protection, printer status handling and a queue to prevent overlapping jobs.

## References

- QZ Tray: https://qz.io/
- QZ Tray raw printing: https://qz.io/docs/raw
- QZ Tray signing: https://qz.io/docs/signing
- TSC support/downloads: https://www.tscprinters.com/
