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

Open `http://127.0.0.1:5173`, choose the sticker design and roll size, then click **Print**. Browser security requires the print dialog; printing is not silent, and the dialog may include a PDF option.

### Two-column 50 × 50 mm roll: setup and print direction

The print order is row-wise: **1 top-left → 2 top-right → 3 next-row left → 4 next-row right**.

1. Load the 50 × 50 mm two-column roll and calibrate the gap/black-mark sensor on the printer.
2. In TSC Windows Printing Preferences, choose custom media **102 mm wide × 50 mm high**. This width includes both 50 mm labels and their 2 mm horizontal gap.
3. Set orientation to **Landscape** and turn off any 90°/automatic rotation setting.
4. Choose the **Small — 50 × 50 mm, two columns** roll in the app. Add labels in pairs; the app lays them out left-to-right, then advances to the next row.
5. Click **Print**. In the print dialog, select **TSC TTP-244 Pro**, verify the preview shows two stickers side-by-side, and set scale to **100% / Actual size** with no margins or fit-to-page scaling.
6. If the preview shows only one column or rotated text, cancel and correct the TSC media width/orientation before printing.
7. Print two labels first, scan the QR codes, and check alignment, darkness and feed before printing a larger batch.

For the one-column 100 × 70 mm and 100 × 150 mm rolls, set matching media dimensions in the driver and use **Portrait** with rotation off.

The browser print layout uses the configured fields and supplied footer. Very small 50 × 50 mm footer text must be checked on the real thermal label.

## Build

```bash
npm run build
```

## Important limitations

- The printer has not been physically tested; verify the TSC driver's custom media, orientation, scaling, positioning, darkness and registration with a real test print.
- Browser printing requires the print dialog and cannot guarantee that the Windows default printer remains selected.
- QR payloads are limited to 180 characters in the starter generator. Prefer a short unique ID or URL.

## References

- TSC support/downloads: https://www.tscprinters.com/
