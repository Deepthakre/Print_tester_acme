# ACME PAINTS QR Sticker Printer — TSC TTP-244 Pro

React + Vite sticker printing project that opens the browser's print dialog with labels sized for the selected TSC TTP-244 Pro roll. Set the TSC printer as the Windows default to have it preselected in the dialog. QZ Tray is not required.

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

## Print using the TSC TTP-244 Pro

Requirements:

- Windows PC and TSC TTP-244 Pro
- Correct TSC Windows printer driver
- Node.js 18 or newer
- Correct roll loaded and media sensor calibrated

### Start the application

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173`, choose the sticker design and roll size, then click **Print**. The browser print dialog should preselect the Windows default printer. Confirm **TSC TTP-244 Pro**, the matching label size, and 100% scale before printing. Browser security requires this dialog; printing is not silent, and the dialog may include a PDF option.

### Calibrate and test

1. Load the selected roll and calibrate its gap/black-mark sensor in the TSC driver/printer settings.
2. Set the matching label size in the TSC driver.
3. Print one or two test labels first.
4. Scan the QR and check text size, position, darkness, feed and registration.
5. Adjust driver media/scaling settings if required for the actual stock/printer.
6. Only then print a larger batch.

The browser print layout uses the configured fields and supplied footer. Very small 50 × 50 mm footer text must be checked on the real thermal label.

## Build

```bash
npm run build
```

## Important limitations

- The printer has not been physically tested; verify scaling, positioning, darkness and registration with a real test print.
- Browser printing requires the print dialog and cannot guarantee that the Windows default printer remains selected.
- QR payloads are limited to 180 characters in the starter generator. Prefer a short unique ID or URL.

## References

- TSC support/downloads: https://www.tscprinters.com/
