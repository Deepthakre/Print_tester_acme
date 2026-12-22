import React, { useMemo, useState } from 'react';
import {
  Alert, Box, Button, Card, CardContent, Chip, Dialog, DialogActions,
  DialogContent, DialogTitle, Divider, Grid,
  MenuItem, Stack, TextField, Typography,
} from '@mui/material';
import { QRCodeSVG } from 'qrcode.react';
import { TEMPLATES } from '../printing/printerConfig.js';
import './stickerPrint.css';

const COMPANY = {
  manufacturer: 'Manufactured By: AcmePaints',
  address: 'Adress :Plot no 10,opp zero degree lounge, isasani nagpur maharashtra 440019',
  email: 'Email:info@acmepaints.com',
  website: 'website: httsp://www.acmepaints.com/',
  helpline: 'hellpline:+942217922117',
};

let productCounter = 102;
let scanCounter = 1;

const blankLabel = () => {
  const qrId = `PRD-2026-${String(productCounter++).padStart(6, '0')}`;
  return {
  id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
  qrId,
  productName: 'Distemper',
  itemCode: 'AP-ACC-00',
  batchNo: '19',
  uspNo: '500',
  mfgDate: '2026-09-19',
  sizeQty: '20kg',
  mrp: 'rs.500',
  qrValue: qrId,
  };
};

const scanLabel = () => {
  const qrId = `SCAN-${String(scanCounter++).padStart(6, '0')}`;
  return {
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    qrId,
    qrValue: qrId,
  };
};

export default function StickerPrinter() {
  const [templateId, setTemplateId] = useState('small');
  const [stickerType, setStickerType] = useState('product');
  const [labels, setLabels] = useState([blankLabel(), blankLabel()]);
  const [scanLabels, setScanLabels] = useState([scanLabel(), scanLabel()]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [message, setMessage] = useState({ type: 'info', text: 'Printing opens the system print dialog. Your Windows default printer should be the TSC TTP-244 Pro.' });
  const template = TEMPLATES[templateId];
  const activeLabels = stickerType === 'scan' ? scanLabels : labels;
  const physicalRows = useMemo(() => template.columns === 2 ? Math.ceil(activeLabels.length / 2) : activeLabels.length, [activeLabels.length, template.columns]);
  const printPageWidth = template.mediaWidth;
  const printPageHeight = template.columns === 2 ? physicalRows * template.labelHeight : template.labelHeight;
  const pageOrientation = template.labelWidth > template.labelHeight ? 'Landscape' : 'Portrait';

  const updateProduct = (id, field, value) => setLabels((current) => current.map((item) => item.id === id ? { ...item, [field]: value, ...(field === 'qrId' && item.qrValue === item.qrId ? { qrValue: value } : {}) } : item));
  const updateScan = (id, field, value) => setScanLabels((current) => current.map((item) => item.id === id ? { ...item, [field]: value } : item));
  const addLabel = () => stickerType === 'scan' ? setScanLabels((current) => [...current, scanLabel()]) : setLabels((current) => [...current, blankLabel()]);
  const removeLabel = (id) => stickerType === 'scan' ? setScanLabels((current) => current.filter((item) => item.id !== id)) : setLabels((current) => current.filter((item) => item.id !== id));

  const validate = () => {
    if (template.columns === 2 && activeLabels.length % 2 !== 0) return 'The two-column 50 × 50 mm roll needs an even number of stickers. Add one more or remove one.';
    const missingIndex = activeLabels.findIndex((item) => !item.qrValue?.trim() || (stickerType === 'product' && (!item.qrId?.trim() || !item.productName?.trim())));
    if (missingIndex >= 0) return `Complete the required QR${stickerType === 'product' ? ', QR ID and Product Name' : ' data'} for Sticker ${missingIndex + 1}.`;
    return '';
  };

  const openPreview = () => {
    const error = validate();
    if (error) {
      setMessage({ type: 'error', text: error });
      return;
    }
    setMessage({ type: 'info', text: 'Review the label layout and print order before continuing.' });
    setPreviewOpen(true);
  };

  const printLabels = () => {
    const error = validate();
    if (error) {
      setMessage({ type: 'error', text: error });
      setPreviewOpen(false);
      return;
    }
    setMessage({ type: 'info', text: `Choose TSC TTP-244 Pro, set ${template.mediaWidth} × ${template.labelHeight} mm and ${pageOrientation}, disable auto-rotate, and use 100% / Actual size.` });
    setPreviewOpen(false);
    window.print();
  };

  return (
    <Box sx={{ maxWidth: 1440, mx: 'auto', p: { xs: 2, md: 4 } }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2} mb={3}>
        <Box><Typography variant="h4" fontWeight={800}>QR Sticker Printer</Typography><Typography color="text.secondary"> 1.1Product labels · QR scan labels · TSC TTP-244 Pro · 203 DPI</Typography></Box>
        <Chip label="Windows default printer" color="primary" variant="outlined" />
      </Stack>

      {template.columns === 2 ? (
        <Alert severity="info" sx={{ mb: 2 }}>
          <Typography fontWeight={700}>4Two-column roll setup</Typography>
          <Typography component="div" variant="body2">
            Stickers print side-by-side in one matrix per batch. The page is 102 mm wide × {printPageHeight} mm long for this batch ({physicalRows} row(s)). Use this custom size instead of 4 × 6 in the TSC driver, select 100% / Actual size with no rotation, and let the printer driver handle the label gap and sensor.
          </Typography>
        </Alert>
      ) : (
        <Alert severity="info" sx={{ mb: 2 }}>
          In the print dialog choose TSC TTP-244 Pro, set media to {template.mediaWidth} mm wide × {template.labelHeight} mm high, use {pageOrientation} with auto-rotate off, and select 100% / Actual size.
        </Alert>
      )}
      <Alert severity={message.type} sx={{ mb: 2 }}>{message.text}</Alert>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined"><CardContent>
            <Typography variant="h6" fontWeight={700} mb={2}>Print configuration</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}><TextField select fullWidth label="Sticker design" value={stickerType} onChange={(e) => setStickerType(e.target.value)}><MenuItem value="product">Product information sticker</MenuItem><MenuItem value="scan">QR scan sticker — SCAN QR CODE / PLEASE SCAN</MenuItem></TextField></Grid>
              <Grid item xs={12} md={6}><TextField select fullWidth label="Sticker size / roll" value={templateId} onChange={(e) => setTemplateId(e.target.value)}>{Object.entries(TEMPLATES).map(([key, value]) => <MenuItem key={key} value={key}>{value.name}</MenuItem>)}</TextField></Grid>
            </Grid>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap mt={2}><Chip size="small" label={`Media ${template.mediaWidth} × ${template.labelHeight} mm`} /><Chip size="small" label={`${template.columns} column(s)`} />{template.columns === 2 && <Chip size="small" label={`Horizontal gap ${template.horizontalGap} mm`} />}<Chip size="small" label="203 DPI" /></Stack>
            <Divider sx={{ my: 3 }} />
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}><Box><Typography variant="h6" fontWeight={700}>{stickerType === 'product' ? 'Product stickers' : 'QR scan stickers'} ({activeLabels.length})</Typography><Typography variant="body2" color="text.secondary">{stickerType === 'product' ? 'Each product has its own QR code and product information.' : 'Each scan sticker has its own QR value.'}</Typography></Box><Button onClick={addLabel}>+ Add sticker</Button></Stack>
            <Stack spacing={2}>
              {activeLabels.map((label, index) => <Card key={label.id} variant="outlined" sx={{ bgcolor: '#fcfdfc' }}><CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}><Typography fontWeight={700}>{stickerType === 'product' ? `Product ${index + 1}` : `Scan sticker ${index + 1}`}</Typography><Button color="error" size="small" onClick={() => removeLabel(label.id)} disabled={activeLabels.length === 1}>Remove</Button></Stack>
                {stickerType === 'product' ? <Grid container spacing={1.5}>
                  <Grid item xs={12} sm={6}><TextField fullWidth size="small" label="QR ID" value={label.qrId} onChange={(e) => updateProduct(label.id, 'qrId', e.target.value)} /></Grid>
                  <Grid item xs={12} sm={6}><TextField fullWidth size="small" label="Product Name" value={label.productName} onChange={(e) => updateProduct(label.id, 'productName', e.target.value)} /></Grid>
                  <Grid item xs={12} sm={6}><TextField fullWidth size="small" label="Item Code" value={label.itemCode} onChange={(e) => updateProduct(label.id, 'itemCode', e.target.value)} /></Grid>
                  <Grid item xs={12} sm={6}><TextField fullWidth size="small" label="Batch NO" value={label.batchNo} onChange={(e) => updateProduct(label.id, 'batchNo', e.target.value)} /></Grid>
                  <Grid item xs={12} sm={6}><TextField fullWidth size="small" label="USP NO" value={label.uspNo} onChange={(e) => updateProduct(label.id, 'uspNo', e.target.value)} /></Grid>
                  <Grid item xs={12} sm={6}><TextField fullWidth size="small" type="date" label="MFG Date" InputLabelProps={{ shrink: true }} value={label.mfgDate} onChange={(e) => updateProduct(label.id, 'mfgDate', e.target.value)} /></Grid>
                  <Grid item xs={12} sm={6}><TextField fullWidth size="small" label="Size/Qty" value={label.sizeQty} onChange={(e) => updateProduct(label.id, 'sizeQty', e.target.value)} /></Grid>
                  <Grid item xs={12} sm={6}><TextField fullWidth size="small" label="MRP" value={label.mrp} onChange={(e) => updateProduct(label.id, 'mrp', e.target.value)} /></Grid>
                  <Grid item xs={12}><TextField fullWidth size="small" label="QR value / URL (encoded in QR)" value={label.qrValue} onChange={(e) => updateProduct(label.id, 'qrValue', e.target.value)} helperText="Defaults to QR ID. You can use a different URL or value." /></Grid>
                </Grid> : <Grid container spacing={2}><Grid item xs={12} sm={6}><TextField fullWidth size="small" label="QR ID" value={label.qrId} onChange={(e) => updateScan(label.id, 'qrId', e.target.value)} /></Grid><Grid item xs={12} sm={6}><TextField fullWidth size="small" label="QR value / URL" value={label.qrValue} onChange={(e) => updateScan(label.id, 'qrValue', e.target.value)} /></Grid></Grid>}
                <Box mt={2} display="flex" alignItems="center" gap={2}><QRCodeSVG value={label.qrValue || 'TEST-QR'} size={76} level="M" /><Typography variant="caption" color="text.secondary">Live QR preview · {label.qrValue || 'Enter QR data'}</Typography></Box>
              </CardContent></Card>)}
            </Stack>
            {template.columns === 2 && activeLabels.length % 2 !== 0 && <Alert severity="info" sx={{ mt: 2 }}>The two-column 50 × 50 mm roll needs an even number of stickers for a complete row.</Alert>}
            <Button fullWidth variant="contained" size="large" sx={{ mt: 3, py: 1.5 }} onClick={openPreview}>Preview before print · {activeLabels.length} sticker(s)</Button>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} lg={4}><Card variant="outlined"><CardContent>
          <Typography variant="h6" fontWeight={700} mb={2}>Print summary</Typography><Stack spacing={1.5}><Summary label="Output" value="Windows print dialog" /><Summary label="Printer" value="Windows default (TSC TTP-244 Pro)" /><Summary label="Sticker design" value={stickerType === 'product' ? 'Product information' : 'QR scan'} /><Summary label="Sticker format" value={template.name} /><Summary label="Sticker count" value={String(activeLabels.length)} /><Summary label="Physical rows" value={String(physicalRows)} /></Stack>
          <Divider sx={{ my: 2 }} /><Typography variant="subtitle2" fontWeight={700} mb={1}>Fixed company footer</Typography><Stack spacing={0.5}>{Object.values(COMPANY).map((line) => <Typography key={line} variant="caption" color="text.secondary">{line}</Typography>)}</Stack>
          <Divider sx={{ my: 2 }} /><Typography variant="body2" color="text.secondary">The browser cannot print silently. Use the print dialog to verify your TSC printer and label-media settings before sending each job.</Typography>
        </CardContent></Card></Grid>
      </Grid>
      <div
        className="print-stage"
        aria-hidden="true"
        style={{
          width: `${printPageWidth}mm`,
          '--media-width': `${template.mediaWidth}mm`,
          '--label-width': `${template.labelWidth}mm`,
          '--label-height': `${template.labelHeight}mm`,
          '--page-height': `${printPageHeight}mm`,
          '--column-gap': `${template.horizontalGap ?? 0}mm`,
        }}
      >
        <style>{`@page { size: ${printPageWidth}mm ${printPageHeight}mm; margin: 0; }`}</style>
        {template.columns === 2
          ? (
            <div className="print-small-sheet">
              {activeLabels.map((label) => <PrintSticker key={label.id} label={label} templateId={templateId} stickerType={stickerType} />)}
            </div>
          )
          : activeLabels.map((label) => <PrintSticker key={label.id} label={label} templateId={templateId} stickerType={stickerType} />)}
      </div>
      <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Print preview — {template.name}</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Check the artwork and order. The first sticker is marked START; the print itself follows the numbered row order.
          </Typography>
          <StickerPreview labels={activeLabels} templateId={templateId} stickerType={stickerType} columns={template.columns} labelWidth={template.labelWidth} columnGap={template.horizontalGap} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPreviewOpen(false)}>Back to edit</Button>
          <Button variant="contained" onClick={printLabels}>Continue to print</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

function StickerPreview({ labels, templateId, stickerType, columns, labelWidth, columnGap }) {
  const renderLabel = (label, index) => (
    <div className="preview-position" key={label.id}>
      <div className="preview-order">{index === 0 ? `${index + 1} · START` : index + 1}</div>
      <PrintSticker label={label} templateId={templateId} stickerType={stickerType} />
    </div>
  );

  if (columns === 2) {
    return (
      <div className="preview-grid" style={{ '--preview-label-width': `${labelWidth}mm`, '--preview-column-gap': `${columnGap}mm` }}>
        {labels.map(renderLabel)}
      </div>
    );
  }

  return <div className="preview-rows">{labels.map(renderLabel)}</div>;
}

function PrintSticker({ label, templateId, stickerType }) {
  if (stickerType === 'scan') return <div className={`print-sticker print-${templateId} scan-sticker`}><div className="scan-heading">SCAN QR CODE</div><QRCodeSVG value={label.qrValue || 'TEST-QR'} level="M" /><div className="scan-footer">PLEASE SCAN</div></div>;
  const details = [
    { name: 'QR ID', value: label.qrId },
    { name: 'Item Code', value: label.itemCode },
    { name: 'Batch NO', value: label.batchNo },
    { name: 'USP NO', value: label.uspNo },
    { name: 'MFG Date', value: label.mfgDate },
    { name: 'Size/Qty', value: label.sizeQty },
    { name: 'MRP', value: label.mrp },
  ];
  return <div className={`print-sticker print-${templateId} product-sticker`}>
    <div className="product-header">
      <div className="product-heading">ACME PAINTS 1.1</div>
      <div className="product-name"><span>Product Name:</span><span>{label.productName}</span></div>
    </div>
    <div className="double-rule" />
    <div className="product-main">
      <div className="product-qr"><QRCodeSVG value={label.qrValue || 'TEST-QR'} level="M" /></div>
      <div className="product-fields">{details.map(({ name, value }) => <div className="product-field" key={name}><span className="product-field-label">{name}:</span><span className="product-field-value">{value}</span></div>)}</div>
    </div>
    <div className="double-rule footer-rule" />
    <div className="product-footer">{Object.entries(COMPANY).map(([key, line]) => <div className={`company-line company-${key}`} key={key}>{line}</div>)}</div>
  </div>;
}

function Summary({ label, value }) { return <Stack direction="row" justifyContent="space-between" spacing={2}><Typography color="text.secondary" variant="body2">{label}</Typography><Typography variant="body2" fontWeight={600} textAlign="right">{value}</Typography></Stack>; }
