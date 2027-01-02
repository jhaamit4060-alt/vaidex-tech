'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import type {
  BillingDocument,
  BillingDocumentType,
  BillingLineItem,
  BillingStatus,
  BusinessProfile,
  DiscountType,
  GstMode,
} from '@/types';
import {
  SERVICE_PRICE_CATALOG,
  DEFAULT_COMPLIMENTARY_PERKS,
  DEFAULT_POLICIES,
  calculateBillingTotals,
  formatINR,
  getNextDocumentNumber,
  numberToIndianWords,
  type ServiceCatalogPreset,
} from '@/lib/billing-utils';
import { siteConfig } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminLoginScreen } from '@/components/admin/AdminLoginScreen';
import { ProformaInvoiceSheet } from '@/components/admin/ProformaInvoiceSheet';
import {
  Plus,
  Save,
  Trash2,
  Eye,
  Edit3,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Receipt,
  Printer,
  ArrowRightLeft,
  Gift,
  Search,
  IndianRupee,
  X,
  Building2,
  Copy,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface BillingEditorState {
  id: string | null;
  documentNumber: string;
  type: BillingDocumentType;
  status: BillingStatus;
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
  packageTotalOverride: number;
  complimentaryPerks: string[];
  policies: string[];
  discountType: DiscountType;
  discountValue: number;
  gstMode: GstMode;
  gstRate: number;
  amountPaid: number;
  paymentTerms: string;
  bankDetails: string;
  notes: string;
}

const DEFAULT_PROFILE_STATE: BusinessProfile = {
  companyName: siteConfig.name,
  tagline: 'Custom Software, CRM & AI Automation Studio',
  email: siteConfig.email,
  phone: siteConfig.phone,
  website: siteConfig.url,
  address: siteConfig.registeredOffice,
  gstin: '',
  pan: '',
  bankAccountName: siteConfig.name,
  bankName: '',
  bankAccountNumber: '',
  bankIfsc: '',
  upiId: '',
  signatoryName: 'Authorized Signatory',
  signatoryTitle: `For ${siteConfig.name}`,
  defaultPaymentTerms:
    '50% advance before starting the project, and 50% after UAT approval & before live deployment on production. Domain renewal after Year 1 is at standard registrar rates.',
  defaultNotes:
    'Thank you for choosing VaidexTech. 100% source code & ownership transferred upon final payment.',
  updatedAt: '',
};

function formatBankSummary(profile: BusinessProfile): string {
  const parts: string[] = [];
  if (profile.bankAccountName) parts.push(`Account Name: ${profile.bankAccountName}`);
  if (profile.bankName) parts.push(`Bank: ${profile.bankName}`);
  if (profile.bankAccountNumber) parts.push(`A/C No: ${profile.bankAccountNumber}`);
  if (profile.bankIfsc) parts.push(`IFSC: ${profile.bankIfsc}`);
  if (profile.upiId) parts.push(`UPI ID: ${profile.upiId}`);
  return parts.length > 0
    ? parts.join(' | ')
    : `UPI / Bank Transfer details shared on confirmation (${profile.companyName}).`;
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function addDaysISO(days: number): string {
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function createEmptyEditor(
  type: BillingDocumentType = 'proforma',
  profile: BusinessProfile = DEFAULT_PROFILE_STATE,
  existingDocs: BillingDocument[] = []
): BillingEditorState {
  return {
    id: null,
    documentNumber: getNextDocumentNumber(type, existingDocs),
    type,
    status: 'draft',
    issueDate: todayISO(),
    validUntil: addDaysISO(15),
    clientName: '',
    clientCompany: '',
    clientEmail: '',
    clientPhone: '',
    clientAddress: '',
    clientGstin: '',
    placeOfSupply: '',
    clientRefId: '',
    projectTitle: '',
    items: [
      {
        id: `item-${Date.now()}-1`,
        name: 'Business Website (Mobile-First Next.js)',
        description:
          'Custom responsive website with WhatsApp enquiry integration, local SEO & SSL setup.',
        hsnSac: '998314',
        quantity: 1,
        unitPrice: 4999,
        isComplimentary: false,
        isIncluded: false,
        badge: '1-Yr Free Domain',
      },
      {
        id: `item-${Date.now()}-2`,
        name: '1-Year Custom Domain Registration (.com / .in)',
        description: `Complimentary 1-year domain provided free by ${profile.companyName} with website build.`,
        hsnSac: '998315',
        quantity: 1,
        unitPrice: 0,
        isComplimentary: true,
        isIncluded: false,
        badge: 'FREE • 1 Year',
      },
    ],
    packageTotalOverride: 0,
    complimentaryPerks: [...DEFAULT_COMPLIMENTARY_PERKS],
    policies: [...DEFAULT_POLICIES],
    discountType: 'flat',
    discountValue: 0,
    gstMode: 'none',
    gstRate: 18,
    amountPaid: 0,
    paymentTerms: profile.defaultPaymentTerms,
    bankDetails: formatBankSummary(profile),
    notes: profile.defaultNotes,
  };
}

export default function AdminBillingPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [documents, setDocuments] = useState<BillingDocument[]>([]);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile>(DEFAULT_PROFILE_STATE);
  const [savingProfile, setSavingProfile] = useState(false);

  const [filterType, setFilterType] = useState<'all' | BillingDocumentType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editor, setEditor] = useState<BillingEditorState>(() => createEmptyEditor('proforma'));
  const [newPerkText, setNewPerkText] = useState('');
  const [viewMode, setViewMode] = useState<'edit' | 'preview' | 'saved' | 'settings'>('edit');
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadData = useCallback(async () => {
    try {
      const [docsRes, profileRes] = await Promise.all([
        fetch('/api/billing'),
        fetch('/api/admin/business-profile'),
      ]);
      let loadedDocs: BillingDocument[] = [];
      if (docsRes.ok) {
        const data = await docsRes.json();
        loadedDocs = data.documents || [];
        setDocuments(loadedDocs);
      }
      if (profileRes.ok) {
        const pData = await profileRes.json();
        if (pData.profile) {
          setBusinessProfile(pData.profile);
          setEditor(prev =>
            prev.id
              ? prev
              : {
                  ...prev,
                  documentNumber: getNextDocumentNumber(prev.type, loadedDocs),
                  paymentTerms: pData.profile.defaultPaymentTerms || prev.paymentTerms,
                  bankDetails: formatBankSummary(pData.profile),
                  notes: pData.profile.defaultNotes || prev.notes,
                }
          );
        }
      } else {
        setEditor(prev =>
          prev.id ? prev : { ...prev, documentNumber: getNextDocumentNumber(prev.type, loadedDocs) }
        );
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetch('/api/admin/auth')
      .then(r => r.json())
      .then(data => {
        setAuthenticated(Boolean(data.authenticated));
        setAuthChecked(true);
        if (data.authenticated) {
          loadData();
        }
      })
      .catch(() => setAuthChecked(true));
  }, [loadData]);

  const totals = useMemo(
    () =>
      calculateBillingTotals({
        items: editor.items,
        packageTotalOverride: editor.packageTotalOverride,
        discountType: editor.discountType,
        discountValue: editor.discountValue,
        gstMode: editor.gstMode,
        gstRate: editor.gstRate,
        amountPaid: editor.amountPaid,
      }),
    [
      editor.items,
      editor.packageTotalOverride,
      editor.discountType,
      editor.discountValue,
      editor.gstMode,
      editor.gstRate,
      editor.amountPaid,
    ]
  );

  const stats = useMemo(() => {
    let quotationCount = 0;
    let invoiceCount = 0;
    let totalQuoted = 0;
    let totalInvoiced = 0;
    let totalCollected = 0;

    for (const doc of documents) {
      const t = calculateBillingTotals(doc);
      if (doc.type === 'quotation') {
        quotationCount++;
        totalQuoted += t.grandTotal;
      } else {
        invoiceCount++;
        totalInvoiced += t.grandTotal;
        totalCollected += doc.status === 'paid' ? t.grandTotal : t.amountPaid;
      }
    }
    return { quotationCount, invoiceCount, totalQuoted, totalInvoiced, totalCollected };
  }, [documents]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.message || 'Invalid password');
      } else {
        setAuthenticated(true);
        setPassword('');
        loadData();
      }
    } catch {
      setAuthError('Failed to sign in');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setDocuments([]);
  };

  const startNewDocument = (type: BillingDocumentType) => {
    setEditor(createEmptyEditor(type, businessProfile, documents));
    setBanner(null);
    setViewMode('edit');
  };

  const selectDocument = (doc: BillingDocument) => {
    setEditor({
      id: doc.id,
      documentNumber: doc.documentNumber,
      type: doc.type,
      status: doc.status,
      issueDate: doc.issueDate,
      validUntil: doc.validUntil,
      clientName: doc.clientName,
      clientCompany: doc.clientCompany || '',
      clientEmail: doc.clientEmail || '',
      clientPhone: doc.clientPhone || '',
      clientAddress: doc.clientAddress || '',
      clientGstin: doc.clientGstin || '',
      placeOfSupply: doc.placeOfSupply || '',
      clientRefId: doc.clientRefId || '',
      projectTitle: doc.projectTitle,
      items: doc.items.length > 0 ? doc.items : [],
      packageTotalOverride: doc.packageTotalOverride || 0,
      complimentaryPerks: doc.complimentaryPerks || [],
      policies: doc.policies && doc.policies.length > 0 ? doc.policies : [...DEFAULT_POLICIES],
      discountType: doc.discountType,
      discountValue: doc.discountValue,
      gstMode: doc.gstMode,
      gstRate: doc.gstRate,
      amountPaid: doc.amountPaid,
      paymentTerms: doc.paymentTerms || '',
      bankDetails: doc.bankDetails || '',
      notes: doc.notes || '',
    });
    setBanner(null);
    if (viewMode === 'settings' || viewMode === 'saved') setViewMode('edit');
  };

  const duplicateCurrentDocument = () => {
    setEditor(prev => ({
      ...prev,
      id: null,
      documentNumber: getNextDocumentNumber(prev.type, documents),
      status: 'draft',
      issueDate: todayISO(),
      validUntil: addDaysISO(15),
    }));
    setViewMode('edit');
    setBanner({
      type: 'success',
      text: 'Duplicated into a fresh draft — update client details and click Save to Database.',
    });
  };

  const addCatalogPreset = (preset: ServiceCatalogPreset) => {
    const newItem: BillingLineItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name: preset.name,
      description: preset.description,
      hsnSac: preset.hsnSac || '998314',
      quantity: 1,
      unitPrice: preset.isComplimentary ? 0 : preset.unitPrice,
      isComplimentary: Boolean(preset.isComplimentary),
      isIncluded: false,
      badge: preset.badge,
    };

    setEditor(prev => {
      const nextItems = [...prev.items, newItem];
      const hasFreeDomainLine = nextItems.some(i => i.name.toLowerCase().includes('domain'));
      if (preset.includesFreeDomain && !hasFreeDomainLine) {
        nextItems.push({
          id: `item-${Date.now()}-domain`,
          name: '1-Year Custom Domain Registration (.com / .in)',
          description: `Complimentary 1-year domain provided free by ${businessProfile.companyName} with website build.`,
          hsnSac: '998315',
          quantity: 1,
          unitPrice: 0,
          isComplimentary: true,
          isIncluded: false,
          badge: 'FREE • 1 Year',
        });
      }
      return {
        ...prev,
        projectTitle: prev.projectTitle || preset.name,
        items: nextItems,
      };
    });
  };

  const addBlankItem = (complimentary = false) => {
    setEditor(prev => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          name: complimentary ? 'Complimentary Add-on' : '',
          description: '',
          quantity: 1,
          unitPrice: 0,
          isComplimentary: complimentary,
          badge: complimentary ? 'FREE' : undefined,
        },
      ],
    }));
  };

  const updateItem = (id: string, patch: Partial<BillingLineItem>) => {
    setEditor(prev => ({
      ...prev,
      items: prev.items.map(item => {
        if (item.id !== id) return item;
        const next = { ...item, ...patch };
        if (next.isComplimentary) {
          next.unitPrice = 0;
          if (!next.badge) next.badge = 'FREE';
        }
        return next;
      }),
    }));
  };

  const removeItem = (id: string) => {
    setEditor(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id),
    }));
  };

  const addPerk = () => {
    const trimmed = newPerkText.trim();
    if (!trimmed) return;
    setEditor(prev => ({
      ...prev,
      complimentaryPerks: prev.complimentaryPerks.includes(trimmed)
        ? prev.complimentaryPerks
        : [...prev.complimentaryPerks, trimmed],
    }));
    setNewPerkText('');
  };

  const removePerk = (perk: string) => {
    setEditor(prev => ({
      ...prev,
      complimentaryPerks: prev.complimentaryPerks.filter(p => p !== perk),
    }));
  };

  const saveDocument = async (overrideStatus?: BillingStatus): Promise<BillingDocument | null> => {
    if (!editor.clientName.trim()) {
      setBanner({ type: 'error', text: 'Please enter Client Full Name before saving to database.' });
      setViewMode('edit');
      return null;
    }
    if (!editor.projectTitle.trim()) {
      setBanner({ type: 'error', text: 'Please enter a Project Title before saving to database.' });
      setViewMode('edit');
      return null;
    }

    setSaving(true);
    setBanner(null);

    const payload = {
      documentNumber: editor.documentNumber || undefined,
      type: editor.type,
      status: overrideStatus ?? editor.status,
      issueDate: editor.issueDate,
      validUntil: editor.validUntil,
      clientName: editor.clientName,
      clientCompany: editor.clientCompany || undefined,
      clientEmail: editor.clientEmail || undefined,
      clientPhone: editor.clientPhone || undefined,
      clientAddress: editor.clientAddress || undefined,
      clientGstin: editor.clientGstin || undefined,
      placeOfSupply: editor.placeOfSupply || undefined,
      clientRefId: editor.clientRefId || undefined,
      projectTitle: editor.projectTitle,
      items: editor.items.map(item => ({
        ...item,
        hsnSac: item.hsnSac || '998314',
        quantity: Number(item.quantity) || 1,
        unitPrice: item.isComplimentary || item.isIncluded ? 0 : Number(item.unitPrice) || 0,
      })),
      packageTotalOverride:
        Number(editor.packageTotalOverride) > 0 ? Number(editor.packageTotalOverride) : undefined,
      complimentaryPerks: editor.complimentaryPerks,
      policies: editor.policies,
      discountType: editor.discountType,
      discountValue: Number(editor.discountValue) || 0,
      gstMode: editor.gstMode,
      gstRate: Number(editor.gstRate) || 0,
      amountPaid: Number(editor.amountPaid) || 0,
      paymentTerms: editor.paymentTerms || undefined,
      bankDetails: editor.bankDetails || undefined,
      notes: editor.notes || undefined,
    };

    try {
      const isEditing = Boolean(editor.id);
      const url = isEditing ? `/api/billing/${editor.id}` : '/api/billing';
      const method = isEditing ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to save document');
      }

      const saved: BillingDocument = data.document;
      selectDocument(saved);
      await loadData();
      setBanner({
        type: 'success',
        text: `Saved ${saved.type === 'quotation' ? 'Quotation' : 'Bill / Invoice'} ${saved.documentNumber} to database!`,
      });
      return saved;
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save document',
      });
      return null;
    } finally {
      setSaving(false);
    }
  };

  const handleSaveBusinessProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setBanner(null);
    try {
      const res = await fetch('/api/admin/business-profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(businessProfile),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to save business details');
      }
      setBusinessProfile(data.profile);
      setEditor(prev => ({
        ...prev,
        bankDetails: formatBankSummary(data.profile),
        paymentTerms: prev.id ? prev.paymentTerms : data.profile.defaultPaymentTerms,
        notes: prev.id ? prev.notes : data.profile.defaultNotes,
      }));
      setBanner({
        type: 'success',
        text: 'Business details saved to database! All quotations & bills will use these details.',
      });
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save business details',
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleConvertToInvoice = async () => {
    if (!editor.id) {
      setBanner({ type: 'error', text: 'Save this quotation first before converting it to a bill.' });
      return;
    }
    setSaving(true);
    setBanner(null);
    try {
      const res = await fetch(`/api/billing/${editor.id}`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to convert quotation');
      }
      const created: BillingDocument = data.document;
      selectDocument(created);
      await loadData();
      setBanner({
        type: 'success',
        text: `Converted to Tax Invoice / Bill ${created.documentNumber} and saved in database!`,
      });
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to convert quotation',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this quotation / bill permanently from database?')) return;
    try {
      const res = await fetch(`/api/billing/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await loadData();
        if (editor.id === id) {
          startNewDocument('quotation');
        }
        setBanner({ type: 'success', text: 'Document deleted from database.' });
      }
    } catch {
      setBanner({ type: 'error', text: 'Failed to delete document.' });
    }
  };

  const handlePrintOnly = () => {
    setViewMode('preview');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleSaveAndPrint = async () => {
    const saved = await saveDocument();
    if (!saved) return;
    setViewMode('preview');
    setTimeout(() => {
      window.print();
    }, 180);
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#07090F]">
        <Loader2 className="w-6 h-6 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <AdminLoginScreen
        title="Quotations & Billing Studio"
        subtitle="Sign in with your admin password to create client quotations, bills, price lists, and printable PDFs."
        password={password}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
        error={authError}
        loading={authLoading}
      />
    );
  }

  const visibleDocuments = documents.filter(doc => {
    if (filterType !== 'all' && doc.type !== filterType) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      doc.documentNumber.toLowerCase().includes(q) ||
      doc.clientName.toLowerCase().includes(q) ||
      (doc.clientCompany || '').toLowerCase().includes(q) ||
      doc.projectTitle.toLowerCase().includes(q)
    );
  });

  return (
    <AdminShell
        title="Quotations & Bills"
        subtitle="Create itemized quotes, GST invoices, manage business details & print A4 PDFs"
        onLogout={handleLogout}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => startNewDocument('proforma')}
              className="gap-1.5"
            >
              <Plus className="w-4 h-4" />
              New PI
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => startNewDocument('quotation')}
              className="gap-1.5"
            >
              <Plus className="w-4 h-4" />
              New Quote
            </Button>
            <Button
              size="sm"
              onClick={() => startNewDocument('invoice')}
              className="gap-1.5"
            >
              <Receipt className="w-4 h-4" />
              New Bill
            </Button>
          </>
        }
      >
        <div id="billing-page-root" className="w-full">
          <div id="billing-page-container" className="w-full">

          {/* Summary KPI Strip */}
          <div className="no-print grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <p className="text-xs font-medium text-neutral-500">Saved Quotations</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">
                {stats.quotationCount}
              </p>
              <p className="text-xs text-brand-600 dark:text-brand-400 mt-0.5 font-medium">
                {formatINR(stats.totalQuoted)} quoted
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <p className="text-xs font-medium text-neutral-500">Saved Bills / Invoices</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">
                {stats.invoiceCount}
              </p>
              <p className="text-xs text-neutral-500 mt-0.5 font-medium">
                {formatINR(stats.totalInvoiced)} billed
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <p className="text-xs font-medium text-neutral-500">Collected Revenue</p>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                {formatINR(stats.totalCollected)}
              </p>
              <p className="text-xs text-neutral-500 mt-0.5">Across paid &amp; partial bills</p>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-600/10 to-indigo-500/10 border border-brand-500/25">
              <p className="text-xs font-semibold text-brand-700 dark:text-brand-300 flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5" />
                Active Website Offer
              </p>
              <p className="text-sm font-bold text-neutral-900 dark:text-white mt-1">
                1-Year Free Domain Included
              </p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">
                Auto-added as ₹0 FREE perk on website quotes
              </p>
            </div>
          </div>

          {banner && (
            <div
              className={cn(
                'no-print mb-6 p-4 rounded-xl border flex items-center justify-between gap-4 text-sm',
                banner.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                  : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
              )}
            >
              <div className="flex items-center gap-2">
                {banner.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{banner.text}</span>
              </div>
              <button
                type="button"
                onClick={() => setBanner(null)}
                className="text-xs opacity-70 hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div id="billing-grid" className="w-full space-y-5">
            {/* Main Workspace (100% Full Width) */}
            <main id="billing-main-col" className="w-full space-y-5">
              {/* Action Toolbar */}
              <div className="no-print p-3.5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('edit')}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                      viewMode === 'edit'
                        ? 'bg-brand-600 text-white shadow-xs'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
                    )}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit &amp; Price List
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('preview')}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                      viewMode === 'preview'
                        ? 'bg-brand-600 text-white shadow-xs'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
                    )}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    A4 PDF Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('saved')}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                      viewMode === 'saved'
                        ? 'bg-brand-600 text-white shadow-xs'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
                    )}
                  >
                    <Receipt className="w-3.5 h-3.5" />
                    Saved in DB ({documents.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('settings')}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
                      viewMode === 'settings'
                        ? 'bg-brand-600 text-white shadow-xs'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-700'
                    )}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    Business Details
                  </button>
                </div>

                {(viewMode === 'edit' || viewMode === 'preview') && (
                  <div className="flex flex-wrap items-center gap-2">
                    {editor.id && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={duplicateCurrentDocument}
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Duplicate
                      </Button>
                    )}
                    {editor.type !== 'invoice' && editor.id && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={saving}
                        onClick={handleConvertToInvoice}
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                        Convert to Bill
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={saving}
                      onClick={() => saveDocument()}
                    >
                      {saving ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Save className="w-3.5 h-3.5" />
                      )}
                      {editor.id ? 'Update in DB' : 'Save to DB'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handlePrintOnly}
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print PDF
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      disabled={saving}
                      onClick={handleSaveAndPrint}
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Save &amp; Print PDF
                    </Button>
                  </div>
                )}
              </div>

              {viewMode === 'saved' ? (
                /* Full-Width Saved Documents Table */
                <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['all', 'proforma', 'quotation', 'invoice'] as const).map(t => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setFilterType(t)}
                          className={cn(
                            'px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors',
                            filterType === t
                              ? 'bg-brand-600 text-white'
                              : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/70'
                          )}
                        >
                          {t === 'invoice'
                            ? 'Bills'
                            : t === 'proforma'
                              ? 'Proforma (PI)'
                              : t === 'quotation'
                                ? 'Quotations'
                                : `All (${documents.length})`}
                        </button>
                      ))}
                    </div>

                    <div className="relative w-full sm:w-72">
                      <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="Search client, number, project..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>

                  {visibleDocuments.length === 0 ? (
                    <div className="py-16 text-center space-y-3">
                      <p className="text-sm text-neutral-500">
                        No saved documents match this filter yet.
                      </p>
                      <Button size="sm" onClick={() => startNewDocument('proforma')}>
                        <Plus className="w-4 h-4" />
                        Create Your First Proforma Invoice
                      </Button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                            <th className="py-3 px-4">Type &amp; Number</th>
                            <th className="py-3 px-4">Client</th>
                            <th className="py-3 px-4">Project</th>
                            <th className="py-3 px-4">Date</th>
                            <th className="py-3 px-4 text-right">Amount</th>
                            <th className="py-3 px-4 text-center">Status</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                          {visibleDocuments.map(doc => {
                            const docTotals = calculateBillingTotals(doc);
                            return (
                              <tr
                                key={doc.id}
                                className="hover:bg-neutral-50/80 dark:hover:bg-neutral-950/60 transition-colors"
                              >
                                <td className="py-3 px-4 whitespace-nowrap">
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={cn(
                                        'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase',
                                        doc.type === 'quotation'
                                          ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                                          : doc.type === 'proforma'
                                            ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                                            : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                                      )}
                                    >
                                      {doc.type === 'quotation'
                                        ? 'Quote'
                                        : doc.type === 'proforma'
                                          ? 'PI'
                                          : 'Bill'}
                                    </span>
                                    <span className="font-mono text-xs font-semibold text-neutral-900 dark:text-white">
                                      {doc.documentNumber}
                                    </span>
                                  </div>
                                </td>
                                <td className="py-3 px-4 font-semibold text-neutral-900 dark:text-white">
                                  {doc.clientCompany || doc.clientName}
                                </td>
                                <td className="py-3 px-4 text-neutral-600 dark:text-neutral-400 max-w-xs truncate">
                                  {doc.projectTitle}
                                </td>
                                <td className="py-3 px-4 text-xs text-neutral-500 whitespace-nowrap">
                                  {doc.issueDate}
                                </td>
                                <td className="py-3 px-4 text-right font-bold tabular-nums whitespace-nowrap text-neutral-900 dark:text-white">
                                  {formatINR(docTotals.grandTotal)}
                                </td>
                                <td className="py-3 px-4 text-center">
                                  <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[11px] font-semibold uppercase text-neutral-600 dark:text-neutral-300">
                                    {doc.status}
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-right whitespace-nowrap">
                                  <div className="inline-flex items-center gap-1.5">
                                    <Button
                                      type="button"
                                      variant="outline"
                                      size="sm"
                                      onClick={() => selectDocument(doc)}
                                    >
                                      Open
                                    </Button>
                                    <button
                                      type="button"
                                      onClick={() => handleDelete(doc.id)}
                                      className="p-2 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                                      aria-label={`Delete ${doc.documentNumber}`}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ) : viewMode === 'settings' ? (
                /* Business Details Settings (Kyra ERP style) */
                <form
                  onSubmit={handleSaveBusinessProfile}
                  className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                    <div>
                      <h2 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-brand-500" />
                        Business Profile &amp; Billing Identity
                      </h2>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Configure once and save to MongoDB — automatically appears on all your Quotations, Bills &amp; A4 PDFs.
                      </p>
                    </div>
                    <Button type="submit" size="sm" disabled={savingProfile} className="gap-1.5 shrink-0">
                      {savingProfile ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Save className="w-3.5 h-3.5" />
                      )}
                      Save Business Details
                    </Button>
                  </div>

                  {/* Company Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Company / Brand Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={businessProfile.companyName}
                        onChange={e =>
                          setBusinessProfile(p => ({ ...p, companyName: e.target.value }))
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Tagline / Subtitle
                      </label>
                      <input
                        type="text"
                        value={businessProfile.tagline}
                        onChange={e => setBusinessProfile(p => ({ ...p, tagline: e.target.value }))}
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Business Email
                      </label>
                      <input
                        type="email"
                        value={businessProfile.email}
                        onChange={e => setBusinessProfile(p => ({ ...p, email: e.target.value }))}
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Business Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        value={businessProfile.phone}
                        onChange={e => setBusinessProfile(p => ({ ...p, phone: e.target.value }))}
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Website URL
                      </label>
                      <input
                        type="text"
                        value={businessProfile.website}
                        onChange={e => setBusinessProfile(p => ({ ...p, website: e.target.value }))}
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Registered Office / Address
                      </label>
                      <input
                        type="text"
                        value={businessProfile.address}
                        onChange={e => setBusinessProfile(p => ({ ...p, address: e.target.value }))}
                        placeholder="e.g. Bengaluru, Karnataka, India"
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Tax & Legal */}
                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Business GSTIN (Optional)
                      </label>
                      <input
                        type="text"
                        value={businessProfile.gstin || ''}
                        onChange={e => setBusinessProfile(p => ({ ...p, gstin: e.target.value }))}
                        placeholder="e.g. 29ABCDE1234F1Z5"
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Business PAN (Optional)
                      </label>
                      <input
                        type="text"
                        value={businessProfile.pan || ''}
                        onChange={e => setBusinessProfile(p => ({ ...p, pan: e.target.value }))}
                        placeholder="e.g. ABCDE1234F"
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Bank & UPI */}
                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                      Bank &amp; UPI Payment Details (Auto-Printed on Bills)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-neutral-500 mb-1">
                          Account Holder Name
                        </label>
                        <input
                          type="text"
                          value={businessProfile.bankAccountName || ''}
                          onChange={e =>
                            setBusinessProfile(p => ({ ...p, bankAccountName: e.target.value }))
                          }
                          placeholder="VaidexTech"
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-500 mb-1">
                          Bank Name
                        </label>
                        <input
                          type="text"
                          value={businessProfile.bankName || ''}
                          onChange={e =>
                            setBusinessProfile(p => ({ ...p, bankName: e.target.value }))
                          }
                          placeholder="e.g. HDFC Bank / SBI"
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-500 mb-1">
                          Account Number
                        </label>
                        <input
                          type="text"
                          value={businessProfile.bankAccountNumber || ''}
                          onChange={e =>
                            setBusinessProfile(p => ({ ...p, bankAccountNumber: e.target.value }))
                          }
                          placeholder="e.g. 50200012345678"
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-500 mb-1">
                          IFSC Code
                        </label>
                        <input
                          type="text"
                          value={businessProfile.bankIfsc || ''}
                          onChange={e =>
                            setBusinessProfile(p => ({ ...p, bankIfsc: e.target.value }))
                          }
                          placeholder="e.g. HDFC0001234"
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-neutral-500 mb-1">
                          UPI ID
                        </label>
                        <input
                          type="text"
                          value={businessProfile.upiId || ''}
                          onChange={e => setBusinessProfile(p => ({ ...p, upiId: e.target.value }))}
                          placeholder="e.g. vaidextech@okaxis"
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Signatory & Default Terms */}
                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Signatory Heading
                      </label>
                      <input
                        type="text"
                        value={businessProfile.signatoryTitle || ''}
                        onChange={e =>
                          setBusinessProfile(p => ({ ...p, signatoryTitle: e.target.value }))
                        }
                        placeholder="For VaidexTech"
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Signatory Name / Designation
                      </label>
                      <input
                        type="text"
                        value={businessProfile.signatoryName || ''}
                        onChange={e =>
                          setBusinessProfile(p => ({ ...p, signatoryName: e.target.value }))
                        }
                        placeholder="Authorized Signatory"
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Default Payment Terms
                      </label>
                      <textarea
                        rows={3}
                        value={businessProfile.defaultPaymentTerms}
                        onChange={e =>
                          setBusinessProfile(p => ({ ...p, defaultPaymentTerms: e.target.value }))
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Default Footer Notes
                      </label>
                      <textarea
                        rows={3}
                        value={businessProfile.defaultNotes}
                        onChange={e =>
                          setBusinessProfile(p => ({ ...p, defaultNotes: e.target.value }))
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white"
                      />
                    </div>
                  </div>
                </form>
              ) : viewMode === 'preview' ? (
                <div className="max-w-[210mm] mx-auto print:max-w-none print:mx-0">
                  <ProformaInvoiceSheet
                    type={editor.type}
                    documentNumber={editor.documentNumber}
                    issueDate={editor.issueDate}
                    validUntil={editor.validUntil}
                    clientName={editor.clientName}
                    clientCompany={editor.clientCompany}
                    clientEmail={editor.clientEmail}
                    clientPhone={editor.clientPhone}
                    clientAddress={editor.clientAddress}
                    clientGstin={editor.clientGstin}
                    placeOfSupply={editor.placeOfSupply}
                    clientRefId={editor.clientRefId}
                    projectTitle={editor.projectTitle}
                    items={editor.items}
                    complimentaryPerks={editor.complimentaryPerks}
                    policies={editor.policies}
                    discountType={editor.discountType}
                    discountValue={editor.discountValue}
                    gstMode={editor.gstMode}
                    gstRate={editor.gstRate}
                    totals={totals}
                    businessProfile={businessProfile}
                  />
                </div>
              ) : (
                /* Editor Mode */
                <div className="space-y-5">
                  {/* Document Type, Status & Dates */}
                  <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                          Document Type
                        </label>
                        <select
                          value={editor.type}
                          onChange={e => {
                            const nextType = e.target.value as BillingDocumentType;
                            setEditor(p => ({
                              ...p,
                              type: nextType,
                              documentNumber: p.id
                                ? p.documentNumber
                                : getNextDocumentNumber(nextType, documents),
                            }));
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        >
                          <option value="proforma">Proforma Invoice (PI)</option>
                          <option value="quotation">Quotation / Proposal</option>
                          <option value="invoice">Tax Invoice / Bill</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                          Status
                        </label>
                        <select
                          value={editor.status}
                          onChange={e =>
                            setEditor(p => ({ ...p, status: e.target.value as BillingStatus }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        >
                          <option value="draft">Draft</option>
                          <option value="sent">Sent</option>
                          <option value="approved">Approved</option>
                          <option value="paid">Paid</option>
                          <option value="overdue">Overdue</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                          Issue Date
                        </label>
                        <input
                          type="date"
                          value={editor.issueDate}
                          onChange={e => setEditor(p => ({ ...p, issueDate: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                          {editor.type === 'quotation' ? 'Valid Until' : 'Due Date'}
                        </label>
                        <input
                          type="date"
                          value={editor.validUntil}
                          onChange={e => setEditor(p => ({ ...p, validUntil: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                          Project Title *
                        </label>
                        <input
                          type="text"
                          value={editor.projectTitle}
                          onChange={e => setEditor(p => ({ ...p, projectTitle: e.target.value }))}
                          placeholder="e.g. Hospital Website Development + 1-Year Free Domain"
                          className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                          Document Number (Auto if blank)
                        </label>
                        <input
                          type="text"
                          value={editor.documentNumber}
                          onChange={e => setEditor(p => ({ ...p, documentNumber: e.target.value }))}
                          placeholder={
                            editor.type === 'quotation' ? 'VT-QT-2027-001' : 'VT-INV-2027-001'
                          }
                          className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                      </div>
                    </div>

                    {/* Client Details */}
                    <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                        Client Details
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                        <input
                          type="text"
                          value={editor.clientName}
                          onChange={e => setEditor(p => ({ ...p, clientName: e.target.value }))}
                          placeholder="Client Full Name *"
                          className="px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <input
                          type="text"
                          value={editor.clientCompany}
                          onChange={e => setEditor(p => ({ ...p, clientCompany: e.target.value }))}
                          placeholder="Business / Company Name"
                          className="px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <input
                          type="text"
                          value={editor.clientPhone}
                          onChange={e => setEditor(p => ({ ...p, clientPhone: e.target.value }))}
                          placeholder="Phone / WhatsApp"
                          className="px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <input
                          type="email"
                          value={editor.clientEmail}
                          onChange={e => setEditor(p => ({ ...p, clientEmail: e.target.value }))}
                          placeholder="Client Email"
                          className="px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <input
                          type="text"
                          value={editor.clientAddress}
                          onChange={e => setEditor(p => ({ ...p, clientAddress: e.target.value }))}
                          placeholder="City / Billing Address"
                          className="px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <input
                          type="text"
                          value={editor.clientGstin}
                          onChange={e => setEditor(p => ({ ...p, clientGstin: e.target.value }))}
                          placeholder="Client GSTIN (Optional)"
                          className="px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <input
                          type="text"
                          value={editor.placeOfSupply}
                          onChange={e => setEditor(p => ({ ...p, placeOfSupply: e.target.value }))}
                          placeholder="Place of Supply (Optional)"
                          className="px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 sm:col-span-2"
                        />
                        <input
                          type="text"
                          value={editor.clientRefId}
                          onChange={e => setEditor(p => ({ ...p, clientRefId: e.target.value }))}
                          placeholder="Client / Ref ID (e.g. VT2701)"
                          className="px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Quick Service Price List Presets */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
                        <IndianRupee className="w-3.5 h-3.5" />
                        Quick Price List — Click to Add to Quote / Bill
                      </h3>
                      <span className="text-[11px] text-neutral-500">
                        Website items auto-include 1-Yr Free Domain
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {SERVICE_PRICE_CATALOG.map(preset => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => addCatalogPreset(preset)}
                          className="text-left p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950/60 hover:border-brand-500/60 hover:bg-brand-50/40 dark:hover:bg-brand-950/20 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[10px] font-semibold uppercase text-neutral-500">
                              {preset.category}
                            </span>
                            <span
                              className={cn(
                                'text-xs font-bold tabular-nums',
                                preset.isComplimentary
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-brand-600 dark:text-brand-400'
                              )}
                            >
                              {preset.isComplimentary ? 'FREE' : formatINR(preset.unitPrice)}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-neutral-900 dark:text-white line-clamp-1">
                            {preset.name}
                          </p>
                          {preset.badge && (
                            <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[10px] font-semibold">
                              {preset.badge}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Line Items Editor */}
                  <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                        Itemized Price Breakdown ({editor.items.length})
                      </h3>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => addBlankItem(true)}
                          className="gap-1.5 text-emerald-700 dark:text-emerald-400"
                        >
                          <Gift className="w-3.5 h-3.5" />
                          Add Free Item
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => addBlankItem(false)}
                          className="gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Custom Item
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {editor.items.map((item, idx) => {
                        const rowTotal = item.isComplimentary
                          ? 0
                          : (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0);
                        return (
                          <div
                            key={item.id}
                            className={cn(
                              'p-4 rounded-xl border space-y-3',
                              item.isComplimentary
                                ? 'bg-emerald-50/40 dark:bg-emerald-950/15 border-emerald-200 dark:border-emerald-800/60'
                                : 'bg-neutral-50/60 dark:bg-neutral-950/60 border-neutral-200 dark:border-neutral-800'
                            )}
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                              <div className="sm:col-span-5">
                                <label className="block text-[10px] font-semibold uppercase text-neutral-500 mb-1">
                                  #{idx + 1} Service / Item Name
                                </label>
                                <input
                                  type="text"
                                  value={item.name}
                                  onChange={e => updateItem(item.id, { name: e.target.value })}
                                  placeholder="e.g. Custom Website Development"
                                  className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white"
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <label className="block text-[10px] font-semibold uppercase text-neutral-500 mb-1">
                                  Qty
                                </label>
                                <input
                                  type="number"
                                  min={1}
                                  value={item.quantity}
                                  onChange={e =>
                                    updateItem(item.id, { quantity: Number(e.target.value) || 1 })
                                  }
                                  className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-sm tabular-nums text-neutral-900 dark:text-white"
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <label className="block text-[10px] font-semibold uppercase text-neutral-500 mb-1">
                                  Price (₹)
                                </label>
                                <input
                                  type="number"
                                  min={0}
                                  disabled={item.isComplimentary}
                                  value={item.isComplimentary ? 0 : item.unitPrice}
                                  onChange={e =>
                                    updateItem(item.id, { unitPrice: Number(e.target.value) || 0 })
                                  }
                                  className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-sm tabular-nums text-neutral-900 dark:text-white disabled:opacity-50"
                                />
                              </div>
                              <div className="sm:col-span-2 text-right">
                                <label className="block text-[10px] font-semibold uppercase text-neutral-500 mb-1">
                                  Total
                                </label>
                                <p
                                  className={cn(
                                    'text-sm font-bold tabular-nums py-1.5',
                                    item.isComplimentary
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : 'text-neutral-900 dark:text-white'
                                  )}
                                >
                                  {item.isComplimentary ? 'FREE (₹0)' : formatINR(rowTotal)}
                                </p>
                              </div>
                              <div className="sm:col-span-1 flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.id)}
                                  className="p-2 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                                  aria-label="Remove item"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                              <div className="sm:col-span-6">
                                <input
                                  type="text"
                                  value={item.description || ''}
                                  onChange={e =>
                                    updateItem(item.id, { description: e.target.value })
                                  }
                                  placeholder="Deliverable details (optional)..."
                                  className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-700 dark:text-neutral-300"
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <input
                                  type="text"
                                  value={item.hsnSac || ''}
                                  onChange={e => updateItem(item.id, { hsnSac: e.target.value })}
                                  placeholder="HSN/SAC 998314"
                                  className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-mono text-neutral-700 dark:text-neutral-300"
                                />
                              </div>
                              <div className="sm:col-span-4 flex flex-wrap items-center justify-end gap-3">
                                <label className="inline-flex items-center gap-1.5 text-xs text-neutral-700 dark:text-neutral-300 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={Boolean(item.isIncluded)}
                                    onChange={e =>
                                      updateItem(item.id, {
                                        isIncluded: e.target.checked,
                                        isComplimentary: e.target.checked
                                          ? false
                                          : item.isComplimentary,
                                      })
                                    }
                                    className="rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500"
                                  />
                                  Included
                                </label>
                                <label className="inline-flex items-center gap-1.5 text-xs text-neutral-700 dark:text-neutral-300 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={Boolean(item.isComplimentary)}
                                    onChange={e =>
                                      updateItem(item.id, {
                                        isComplimentary: e.target.checked,
                                        isIncluded: e.target.checked ? false : item.isIncluded,
                                      })
                                    }
                                    className="rounded border-neutral-300 text-emerald-600 focus:ring-emerald-500"
                                  />
                                  FREE
                                </label>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Complimentary Perks + Tax & Totals */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Perks & Terms */}
                    <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                          <Gift className="w-3.5 h-3.5" />
                          Complimentary Perks Included (Shown in Green Box)
                        </h3>
                        <div className="space-y-1.5 mb-2.5">
                          {editor.complimentaryPerks.map(perk => (
                            <div
                              key={perk}
                              className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-800/50 text-xs text-neutral-800 dark:text-neutral-200"
                            >
                              <span>{perk}</span>
                              <button
                                type="button"
                                onClick={() => removePerk(perk)}
                                className="text-neutral-400 hover:text-red-500"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={newPerkText}
                            onChange={e => setNewPerkText(e.target.value)}
                            onKeyDown={e => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                addPerk();
                              }
                            }}
                            placeholder="Add another free inclusion (e.g. Free 1-Year Business Email)"
                            className="flex-1 px-3 py-1.5 rounded-lg bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white"
                          />
                          <Button type="button" variant="outline" size="sm" onClick={addPerk}>
                            Add
                          </Button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                          Payment Terms
                        </label>
                        <textarea
                          rows={2}
                          value={editor.paymentTerms}
                          onChange={e => setEditor(p => ({ ...p, paymentTerms: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                          Bank / UPI Details
                        </label>
                        <textarea
                          rows={2}
                          value={editor.bankDetails}
                          onChange={e => setEditor(p => ({ ...p, bankDetails: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                          Notes
                        </label>
                        <textarea
                          rows={2}
                          value={editor.notes}
                          onChange={e => setEditor(p => ({ ...p, notes: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white"
                        />
                      </div>
                    </div>

                    {/* Totals & Tax Controls */}
                    <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
                      <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                        Tax, Discount &amp; Grand Total
                      </h3>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase text-neutral-500 mb-1">
                          Package Lump-Sum Price (₹) — Optional (use when rows are &ldquo;Included&rdquo;)
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={editor.packageTotalOverride}
                          onChange={e =>
                            setEditor(p => ({
                              ...p,
                              packageTotalOverride: Number(e.target.value) || 0,
                            }))
                          }
                          placeholder="0 = auto sum itemized rows"
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm tabular-nums text-neutral-900 dark:text-white"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold uppercase text-neutral-500 mb-1">
                            Discount Type
                          </label>
                          <select
                            value={editor.discountType}
                            onChange={e =>
                              setEditor(p => ({
                                ...p,
                                discountType: e.target.value as DiscountType,
                              }))
                            }
                            className="w-full px-2.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white"
                          >
                            <option value="flat">Flat (₹)</option>
                            <option value="percent">Percent (%)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold uppercase text-neutral-500 mb-1">
                            Discount Value
                          </label>
                          <input
                            type="number"
                            min={0}
                            value={editor.discountValue}
                            onChange={e =>
                              setEditor(p => ({
                                ...p,
                                discountValue: Number(e.target.value) || 0,
                              }))
                            }
                            className="w-full px-2.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs tabular-nums text-neutral-900 dark:text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold uppercase text-neutral-500 mb-1">
                            GST Mode
                          </label>
                          <select
                            value={editor.gstMode}
                            onChange={e =>
                              setEditor(p => ({ ...p, gstMode: e.target.value as GstMode }))
                            }
                            className="w-full px-2.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white"
                          >
                            <option value="none">No GST (0%)</option>
                            <option value="cgst_sgst">CGST + SGST</option>
                            <option value="igst">IGST</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold uppercase text-neutral-500 mb-1">
                            GST Rate (%)
                          </label>
                          <input
                            type="number"
                            min={0}
                            max={28}
                            disabled={editor.gstMode === 'none'}
                            value={editor.gstMode === 'none' ? 0 : editor.gstRate}
                            onChange={e =>
                              setEditor(p => ({ ...p, gstRate: Number(e.target.value) || 0 }))
                            }
                            className="w-full px-2.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs tabular-nums text-neutral-900 dark:text-white disabled:opacity-50"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase text-neutral-500 mb-1">
                          Advance / Amount Paid (₹)
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={editor.amountPaid}
                          onChange={e =>
                            setEditor(p => ({ ...p, amountPaid: Number(e.target.value) || 0 }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm tabular-nums text-neutral-900 dark:text-white"
                        />
                      </div>

                      <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2 text-sm">
                        <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                          <span>Subtotal</span>
                          <span className="font-semibold tabular-nums">
                            {formatINR(totals.subtotal)}
                          </span>
                        </div>
                        {totals.discountAmount > 0 && (
                          <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                            <span>Discount</span>
                            <span className="font-semibold tabular-nums">
                              - {formatINR(totals.discountAmount)}
                            </span>
                          </div>
                        )}
                        {totals.gstAmount > 0 && (
                          <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                            <span>GST ({editor.gstRate}%)</span>
                            <span className="tabular-nums">{formatINR(totals.gstAmount)}</span>
                          </div>
                        )}
                        <div className="flex justify-between pt-2 border-t border-neutral-200 dark:border-neutral-800 text-lg font-extrabold text-neutral-900 dark:text-white">
                          <span>Grand Total</span>
                          <span className="tabular-nums text-brand-600 dark:text-brand-400">
                            {formatINR(totals.grandTotal)}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-500">
                          {numberToIndianWords(totals.grandTotal)}
                        </p>
                        {totals.amountPaid > 0 && (
                          <div className="flex justify-between pt-2 border-t border-neutral-200 dark:border-neutral-800 text-sm font-bold text-amber-600 dark:text-amber-400">
                            <span>Balance Due</span>
                            <span className="tabular-nums">{formatINR(totals.balanceDue)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
