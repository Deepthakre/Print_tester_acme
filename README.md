# ACME PAINTS QR Sticker Printer — TSC TTP-244 Pro

React + Vite sticker printing project that opens the browser's print dialog with labels sized for the selected TSC TTP-244 Pro roll. Set the TSC printer as the Windows default to have it preselected in the dialog. QZ Tray is not required.

## Sticker designs

### 1. QR scan sticker

- Heading: `SCAN QR CODE`
- Large centered QR code
- Footer text: `PLEASE SCAN`
- Available on the selected sticker size.

### 2. Product information sticker

The product label uses a bold `ACME PAINTS` heading, a boxed product-name row, a QR code on the left, the remaining product fields on the right, and the fixed company footer. All sticker text is bold; the email and website lines are bold italic.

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

The 50 × 50 mm product label fills the sticker vertically with the brand and product name, QR/details section, and full company footer. The brand heading has extra top clearance to reduce clipping from small registration shifts. Check small thermal text and QR readability on a real print before production.

## Supported media

| Selection | Label size | Media width | Columns | Horizontal gap |
|---|---:|---:|---:|---:|
| Small | 50 × 50 mm | 102 mm | 2 | 2 mm |
| Medium | 100 × 70 mm | 100 mm | 1 | 0 mm |
| Large | 100 × 150 mm | 100 mm | 1 | 0 mm |

The 50 × 50 mm labels are arranged in two columns with a 2 mm horizontal gap (50 + 2 + 50 = 102 mm). The number of labels must be even to complete each physical row.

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

The app prints a single matrix per batch in the roll's native orientation: **102 mm media width × (50 mm × number of rows) label length**. Each row uses two 50 mm labels separated by 2 mm. Sticker 1 is the left column and sticker 2 is the right column. For four stickers, the print area is **102 × 100 mm**, forming a 2×2 matrix. There is no app-side rotation.

1. Load the 50 × 50 mm two-column roll and calibrate the gap/black-mark sensor on the printer.
2. Choose the **Small — 50 × 50 mm, two columns** roll in the app and add labels in pairs.
3. Click **Preview before print**. Confirm sticker 1 is on the left and sticker 2 on the right, then click **Continue to print**.
4. In the system print dialog, select **TSC TTP-244 Pro**, choose a custom size matching the batch (for four stickers, **102 mm wide × 100 mm long**), and set scale to **100% / Actual size** with no fit-to-page scaling or rotation. Do not select the **4 × 6 in** preset for a four-sticker batch; it requests 152.4 mm of feed length.
5. If the system dialog preview does not match the app preview, cancel and correct the TSC driver media/orientation settings.
6. Print two labels first, scan the QR codes, and check alignment, darkness and feed before printing a larger batch.

For the one-column **100 × 70 mm** roll, set the matching media dimensions in the driver and use **Landscape** with auto-rotate off. For the **100 × 150 mm** roll, use **Portrait** with auto-rotate off. Keep the driver orientation matched to the label dimensions so the artwork isn't rotated into a smaller area.

The browser print layout uses the configured fields and supplied footer. Small 50 × 50 mm footer text must be checked on the real thermal label.

## Build

```bash
npm run build
```

## Important limitations

- The printer has not been physically tested; measure the total roll width, label width, inter-column gap and feed-direction label gap. Update `src/printing/printerConfig.js` if those measurements differ from 102 mm media width, 50 mm labels and 2 mm between columns. Verify the TSC driver's media size, scaling, positioning, darkness and registration with a one-row test print.
- Browser printing requires the print dialog and cannot guarantee that the Windows default printer remains selected.
- QR payloads are limited to 180 characters in the starter generator. Prefer a short unique ID or URL.

## References

- TSC support/downloads: https://www.tscprinters.com/
