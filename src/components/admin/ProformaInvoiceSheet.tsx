'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import type {
  BillingDocumentType,
  BillingLineItem,
  BusinessProfile,
  DiscountType,
  GstMode,
} from '@/types';
import {
  DEFAULT_POLICIES,
  formatINRDecimals,
  numberToIndianWords,
  type BillingTotals,
} from '@/lib/billing-utils';

interface ProformaInvoiceSheetProps {
  type: BillingDocumentType;
  documentNumber: string;
  issueDate: string;
  validUntil: string;
  clientName: string;
  clientCompany: string;
  clientEmail: string;
  clientPhone: string;
  clientAddress: string;
  clientGstin: string;
  placeOfSupply: string;
  clientRefId: string;
  projectTitle: string;
  items: BillingLineItem[];
  complimentaryPerks: string[];
  policies: string[];
  discountType: DiscountType;
  discountValue: number;
  gstMode: GstMode;
  gstRate: number;
  totals: BillingTotals;
  businessProfile: BusinessProfile;
}

export function ProformaInvoiceSheet({
  type,
  documentNumber,
  issueDate,
  validUntil,
  clientName,
  clientCompany,
  clientEmail,
  clientPhone,
  clientAddress,
  clientGstin,
  placeOfSupply,
  clientRefId,
  projectTitle,
  items,
  policies,
  discountType,
  discountValue,
  gstMode,
  gstRate,
  totals,
  businessProfile,
}: ProformaInvoiceSheetProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const upiId = businessProfile.upiId?.trim() || '';
  const payableAmount = totals.balanceDue > 0 ? totals.balanceDue : totals.grandTotal;

  useEffect(() => {
    let active = true;
    if (!upiId) {
      setQrDataUrl('');
      return;
    }

    const params = new URLSearchParams({
      pa: upiId,
      pn: businessProfile.companyName || 'VaidexTech',
      cu: 'INR',
    });
    if (payableAmount > 0) {
      params.set('am', payableAmount.toFixed(2));
    }
    if (documentNumber) {
      params.set('tn', `Payment ${documentNumber}`);
    }

    const upiUri = `upi://pay?${params.toString()}`;
    QRCode.toDataURL(upiUri, {
      width: 220,
      margin: 1,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then(url => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [upiId, businessProfile.companyName, payableAmount, documentNumber]);

  const docHeading =
    type === 'proforma'
      ? 'PROFORMA INVOICE'
      : type === 'invoice'
        ? 'TAX INVOICE'
        : 'QUOTATION';

  const numberLabel =
    type === 'quotation' ? 'Quotation No' : 'Invoice No';
  const dateLabel =
    type === 'quotation' ? 'Quotation Date' : 'Invoice Date';

  const displayWebsite = (businessProfile.website || '')
    .replace(/^https?:\/\//i, '')
    .replace(/\/$/, '');

  const activePolicies = policies.length > 0 ? policies : DEFAULT_POLICIES;

  const wordsText = numberToIndianWords(totals.grandTotal)
    .replace(/^Rupees\s+/i, 'Rs. ')
    .replace(/\s+Only$/i, ' Rupees Only');

  const isSinglePageCandidate = items.length <= 3;

  return (
    <div
      id="printable-billing-sheet"
      data-single-page={isSinglePageCandidate ? 'true' : 'false'}
      className="bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-lg p-7 sm:p-9 space-y-4 print:space-y-2.5 text-[12px] leading-snug font-sans"
    >
      {/* 1. Corporate Brand Header */}
      <div className="print-avoid-break pb-3 print:pb-2.5 border-b-2 border-[#1E3A8A] flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-lg bg-[#0F172A] flex items-center justify-center shrink-0">
              <svg width="24" height="24" viewBox="0 0 64 64" fill="none">
                <polygon
                  points="8,14 19,14 29,40.5 39,14 46,14 31.5,51 24,51"
                  fill="#FFFFFF"
                />
                <polygon points="48.5,14 56,14 41.5,51 34,51" fill="#818CF8" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-[#1E3A8A] leading-tight">
                {businessProfile.companyName}
              </h2>
              {businessProfile.tagline && (
                <p className="text-[10.5px] italic font-medium text-[#1E3A8A]/85">
                  {businessProfile.tagline}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="text-right text-[11px] leading-relaxed shrink-0">
          <p className="font-bold text-[#1E3A8A]">{businessProfile.companyName}</p>
          {businessProfile.address && (
            <p className="text-slate-700">{businessProfile.address}</p>
          )}
          {businessProfile.phone && (
            <p className="text-slate-700">Contact: {businessProfile.phone}</p>
          )}
          <p className="text-slate-700">
            {businessProfile.email ? `Email: ${businessProfile.email}` : ''}
            {businessProfile.email && displayWebsite ? ' | ' : ''}
            {displayWebsite ? `website: ${displayWebsite}` : ''}
          </p>
          {(businessProfile.gstin || businessProfile.pan) && (
            <p className="text-[10.5px] font-mono text-slate-600">
              {businessProfile.gstin ? `GSTIN: ${businessProfile.gstin}` : ''}
              {businessProfile.gstin && businessProfile.pan ? ' | ' : ''}
              {businessProfile.pan ? `PAN: ${businessProfile.pan}` : ''}
            </p>
          )}
        </div>
      </div>

      {/* 2. Centered Underlined Document Title */}
      <div className="print-avoid-break text-center py-0">
        <span className="inline-block text-base sm:text-lg print:text-base font-extrabold tracking-wider text-[#1E3A8A] border-b-2 border-[#1E3A8A] pb-0.5 px-2">
          {docHeading}
        </span>
      </div>

      {/* 3. Invoice / Document Details + Reference Info Box */}
      <div className="print-avoid-break rounded-xl border border-slate-200 bg-slate-50/70 grid grid-cols-2 divide-x divide-slate-200">
        <div className="p-3 print:p-2.5 space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A8A]">
            {type === 'quotation' ? 'QUOTATION DETAILS' : 'INVOICE DETAILS'}
          </p>
          <p className="text-xs text-slate-800">
            {numberLabel}:{' '}
            <span className="font-semibold font-mono text-slate-950">
              {documentNumber || 'AUTO-NUMBER'}
            </span>
          </p>
          <p className="text-xs text-slate-800">
            {dateLabel}: <span className="font-medium text-slate-950">{issueDate}</span>
          </p>
          {validUntil && (
            <p className="text-xs text-slate-800">
              {type === 'quotation' ? 'Valid Until' : 'Due Date'}:{' '}
              <span className="font-medium text-slate-950">{validUntil}</span>
            </p>
          )}
        </div>

        <div className="p-3 print:p-2.5 space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A8A]">
            REFERENCE INFO
          </p>
          <p className="text-xs text-slate-800">
            Place of Supply:{' '}
            <span className="text-slate-900">
              {placeOfSupply || clientAddress || 'Pan-India (Online Delivery)'}
            </span>
          </p>
          {clientRefId && (
            <p className="text-xs text-slate-800">
              Client / Ref ID: <span className="font-mono font-semibold">{clientRefId}</span>
            </p>
          )}
          {projectTitle && (
            <p className="text-xs text-slate-800">
              Project: <span className="font-semibold text-slate-950">{projectTitle}</span>
            </p>
          )}
        </div>
      </div>

      {/* 4. Client Details & Billing Composition */}
      <div className="print-avoid-break rounded-xl border border-slate-200 bg-slate-50/70 p-3 print:p-2.5 flex items-start justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A8A]">
            CLIENT DETAILS &amp; BILLING COMPOSITION
          </p>
          <p className="text-sm font-extrabold uppercase tracking-tight text-slate-950">
            {clientCompany || clientName || 'CLIENT NAME'}
          </p>
          {clientCompany && clientName && (
            <p className="text-xs text-slate-700">Attn: {clientName}</p>
          )}
          {clientAddress && (
            <p className="text-xs text-slate-700 whitespace-pre-line">{clientAddress}</p>
          )}
          {clientEmail && <p className="text-[11px] text-slate-600">Email: {clientEmail}</p>}
          {clientGstin && (
            <p className="text-[11px] font-mono text-slate-700">GSTIN: {clientGstin}</p>
          )}
        </div>

        {clientPhone && (
          <div className="text-right shrink-0 pt-4">
            <p className="text-xs font-medium text-slate-800 whitespace-nowrap">
              Mobile: {clientPhone}
            </p>
          </div>
        )}
      </div>

      {/* 5. Corporate Bordered Line Items Table */}
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full table-fixed text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-[#1E3A8A]">
              <th className="py-2.5 px-3.5">SERVICE / PRODUCT DESCRIPTION</th>
              <th className="py-2.5 px-2 text-center w-20">HSN/SAC</th>
              <th className="py-2.5 px-2 text-center w-12">QTY</th>
              <th className="py-2.5 px-3 text-right w-28">RATE (₹)</th>
              <th className="py-2.5 px-3.5 text-right w-32">TOTAL (₹)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-xs">
            {items.map(item => {
              const rowTotal =
                item.isComplimentary || item.isIncluded
                  ? 0
                  : (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0);

              return (
                <tr key={item.id} className="print-avoid-break">
                  <td className="py-2.5 print:py-2 px-3.5 align-top border-r border-slate-200 break-words">
                    <p className="font-bold text-slate-950">{item.name || 'Service Deliverable'}</p>
                    {item.description && (
                      <p className="text-[11px] print:text-[10px] text-slate-600 mt-0.5 leading-snug">
                        {item.description}
                      </p>
                    )}
                  </td>
                  <td className="py-2.5 print:py-2 px-2 text-center align-middle border-r border-slate-200 font-mono text-[11px] text-slate-700">
                    {item.hsnSac || '998314'}
                  </td>
                  <td className="py-2.5 print:py-2 px-2 text-center align-middle border-r border-slate-200 tabular-nums text-slate-800">
                    {item.quantity}
                  </td>
                  <td className="py-2.5 print:py-2 px-3 text-right align-middle border-r border-slate-200 tabular-nums whitespace-nowrap text-slate-800">
                    {item.isComplimentary ? (
                      <span className="font-semibold text-emerald-700">FREE (1 Yr)</span>
                    ) : item.isIncluded ? (
                      <span className="text-slate-700">Included</span>
                    ) : (
                      formatINRDecimals(item.unitPrice)
                    )}
                  </td>
                  <td className="py-2.5 print:py-2 px-3.5 text-right align-middle tabular-nums whitespace-nowrap font-medium text-slate-900">
                    {item.isComplimentary ? (
                      <span className="font-semibold text-emerald-700">FREE</span>
                    ) : item.isIncluded ? (
                      <span className="text-slate-700">Included</span>
                    ) : (
                      formatINRDecimals(rowTotal)
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="bg-slate-50/90 border-t border-slate-200">
            {(totals.discountAmount > 0 || totals.gstAmount > 0) && (
              <tr className="border-b border-slate-200 text-[11px] text-slate-700">
                <td colSpan={4} className="py-1.5 px-3.5 text-right border-r border-slate-200">
                  Subtotal
                </td>
                <td className="py-1.5 px-3.5 text-right tabular-nums whitespace-nowrap font-medium">
                  {formatINRDecimals(totals.subtotal)}
                </td>
              </tr>
            )}
            {totals.discountAmount > 0 && (
              <tr className="border-b border-slate-200 text-[11px] text-emerald-700">
                <td colSpan={4} className="py-1.5 px-3.5 text-right border-r border-slate-200">
                  Discount{discountType === 'percent' ? ` (${discountValue}%)` : ''}
                </td>
                <td className="py-1.5 px-3.5 text-right tabular-nums whitespace-nowrap font-medium">
                  - {formatINRDecimals(totals.discountAmount)}
                </td>
              </tr>
            )}
            {gstMode === 'cgst_sgst' && totals.gstAmount > 0 && (
              <>
                <tr className="border-b border-slate-200 text-[11px] text-slate-700">
                  <td colSpan={4} className="py-1.5 px-3.5 text-right border-r border-slate-200">
                    CGST ({gstRate / 2}%)
                  </td>
                  <td className="py-1.5 px-3.5 text-right tabular-nums whitespace-nowrap">
                    {formatINRDecimals(totals.cgst)}
                  </td>
                </tr>
                <tr className="border-b border-slate-200 text-[11px] text-slate-700">
                  <td colSpan={4} className="py-1.5 px-3.5 text-right border-r border-slate-200">
                    SGST ({gstRate / 2}%)
                  </td>
                  <td className="py-1.5 px-3.5 text-right tabular-nums whitespace-nowrap">
                    {formatINRDecimals(totals.sgst)}
                  </td>
                </tr>
              </>
            )}
            {gstMode === 'igst' && totals.gstAmount > 0 && (
              <tr className="border-b border-slate-200 text-[11px] text-slate-700">
                <td colSpan={4} className="py-1.5 px-3.5 text-right border-r border-slate-200">
                  IGST ({gstRate}%)
                </td>
                <td className="py-1.5 px-3.5 text-right tabular-nums whitespace-nowrap">
                  {formatINRDecimals(totals.igst)}
                </td>
              </tr>
            )}
            <tr className="print-avoid-break">
              <td colSpan={4} className="py-2.5 print:py-2 px-3.5 text-right border-r border-slate-200">
                <p className="text-sm font-extrabold text-slate-950 leading-tight">
                  Total Payable Amount
                </p>
                <p className="text-[10px] italic text-slate-600 mt-0.5">
                  {gstMode === 'none' ? '(Inclusive of all taxes)' : `(Includes ${gstRate}% GST)`}
                </p>
              </td>
              <td className="py-2.5 print:py-2 px-3.5 text-right align-middle">
                <span className="text-base font-extrabold text-[#1E3A8A] tabular-nums whitespace-nowrap">
                  {formatINRDecimals(totals.grandTotal)}
                </span>
              </td>
            </tr>
            {totals.amountPaid > 0 && (
              <tr className="border-t border-slate-200 text-xs">
                <td colSpan={4} className="py-2 px-3.5 text-right border-r border-slate-200">
                  <span className="text-emerald-700 font-semibold mr-3">
                    Advance Paid: {formatINRDecimals(totals.amountPaid)}
                  </span>
                  <span className="font-bold text-slate-900">Balance Due</span>
                </td>
                <td className="py-2 px-3.5 text-right font-extrabold text-[#1E3A8A] tabular-nums whitespace-nowrap">
                  {formatINRDecimals(totals.balanceDue)}
                </td>
              </tr>
            )}
          </tfoot>
        </table>
      </div>

      {/* 6. Net Payable in Words */}
      <p className="print-avoid-break text-xs text-slate-800">
        <span className="italic">Net Payable to {businessProfile.companyName}: </span>
        <span className="font-bold text-slate-950">{wordsText}</span>
      </p>

      {/* 7. Banking & Payment Info + Scannable UPI QR Code */}
      <div className="print-avoid-break rounded-xl border border-slate-200 bg-slate-50/70 grid grid-cols-12 divide-x divide-slate-200">
        <div className="col-span-8 p-3 print:p-2.5 space-y-0.5 text-xs print:text-[11px]">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A8A] mb-1">
            BANKING &amp; PAYMENT INFO
          </p>
          <p className="text-slate-800">
            In Favour of:{' '}
            <span className="font-bold uppercase text-slate-950">
              {businessProfile.bankAccountName || businessProfile.companyName}
            </span>
          </p>
          {businessProfile.bankName && (
            <p className="text-slate-800">
              Name Of the Bank:{' '}
              <span className="font-bold text-slate-950">{businessProfile.bankName}</span>
            </p>
          )}
          {businessProfile.bankAccountNumber && (
            <p className="text-slate-800">
              Account No:{' '}
              <span className="font-bold font-mono text-slate-950">
                {businessProfile.bankAccountNumber}
              </span>
            </p>
          )}
          {businessProfile.bankIfsc && (
            <p className="text-slate-800">
              IFSC Code:{' '}
              <span className="font-bold font-mono text-slate-950">
                {businessProfile.bankIfsc}
              </span>
            </p>
          )}
          {businessProfile.upiId && (
            <p className="text-slate-800">
              UPI ID:{' '}
              <span className="font-bold font-mono text-slate-950">{businessProfile.upiId}</span>
            </p>
          )}
          {!businessProfile.bankName &&
            !businessProfile.bankAccountNumber &&
            !businessProfile.upiId && (
              <p className="no-print text-[11px] text-slate-500 italic">
                Add your Bank &amp; UPI details in the &ldquo;Business Details&rdquo; tab to display them here automatically.
              </p>
            )}
        </div>

        <div className="col-span-4 p-3 print:p-2 flex flex-col items-center justify-center text-center">
          {qrDataUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrDataUrl}
                alt="UPI Payment QR Code"
                className="w-24 h-24 print:w-20 print:h-20 object-contain"
              />
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-800 mt-1">
                SCAN TO PAY VIA UPI
              </p>
            </>
          ) : (
            <p className="no-print text-[10.5px] text-slate-400 px-2">
              Set UPI ID in Business Details to auto-generate scannable QR
            </p>
          )}
        </div>
      </div>

      {/* 8. Policies & Legal Compliance */}
      <div className="print-avoid-break space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A8A]">
          POLICIES &amp; LEGAL COMPLIANCE
        </p>
        <ul className="list-disc pl-4 space-y-0.5 text-[10.5px] print:text-[10px] text-slate-800 leading-snug">
          {(type === 'quotation' || type === 'proforma') && totals.grandTotal > 0 && (
            <li className="font-medium text-slate-950">
              <strong>50–50 Payment Milestones:</strong> 50% Before Project Kickoff (
              <strong>{formatINRDecimals(Math.round(totals.grandTotal / 2))}</strong>) &amp; 50% After
              UAT &amp; Strictly Before Production Go-Live (
              <strong>
                {formatINRDecimals(totals.grandTotal - Math.round(totals.grandTotal / 2))}
              </strong>
              ).
            </li>
          )}
          {activePolicies
            .filter(
              p =>
                !((type === 'quotation' || type === 'proforma') && totals.grandTotal > 0) ||
                !p.toLowerCase().startsWith('payment schedule:')
            )
            .map((policy, index) => (
              <li key={`${index}-${policy.slice(0, 16)}`}>{policy}</li>
            ))}
        </ul>
      </div>

      {/* 9. Bottom Corporate Footer */}
      <div className="print-avoid-break pt-2.5 print:pt-2 border-t-2 border-[#1E3A8A] text-center space-y-0.5">
        <p className="text-xs font-extrabold uppercase tracking-wide text-slate-950">
          THANK YOU FOR CHOOSING {businessProfile.companyName}
        </p>
        <p className="text-[10.5px] font-medium text-slate-700">
          {[
            businessProfile.tagline,
            displayWebsite ? `website: ${displayWebsite}` : '',
            businessProfile.email ? `Email: ${businessProfile.email}` : '',
          ]
            .filter(Boolean)
            .join(' | ')}
        </p>
      </div>
    </div>
  );
}
