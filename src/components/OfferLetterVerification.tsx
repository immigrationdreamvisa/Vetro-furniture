import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Loader2,
  Mail,
  Phone,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';

export interface OfferCompany {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
}

export interface OfferFile {
  url: string;
  originalName?: string;
  size?: number;
  format?: string;
}

export type OfferStatus = 'Approved' | 'Sent' | 'Draft' | string;

export interface OfferRecord {
  _id: string;
  reference: string;
  status: OfferStatus;
  company: OfferCompany;
  file: OfferFile;
  notes?: string;
  createdAt: string;
}

interface OfferApiSuccessResponse {
  success: true;
  message: string;
  data: OfferRecord;
}

interface OfferApiErrorResponse {
  success: false;
  message?: string;
  errors?: unknown[];
}

type OfferApiResponse = OfferApiSuccessResponse | OfferApiErrorResponse;

export interface OfferLetterVerificationProps {
  /** Fixed default company ID per public offer lookup specification */
  companyId?: string;
  /** Optional initial reference number to prefill */
  initialReference?: string;
  /** Base API URL override */
  apiBaseUrl?: string;
  /** Render compactly inside another page (removes outer min-h-screen wrapper) */
  embedded?: boolean;
  /** Visual palette: standalone indigo/slate or Vetro editorial warm palette */
  theme?: 'indigo' | 'vetro';
}

const DEFAULT_API_BASE_URL = 'https://offer-letter-app.onrender.com';
const DEFAULT_COMPANY_ID = '6b128105cf928e58a8a933d6';

function detectFileKind(file?: OfferFile): 'pdf' | 'image' | 'other' {
  if (!file?.url) return 'other';
  const cleanUrl = file.url.split('?')[0].toLowerCase();
  const format = (file.format || '').trim().toLowerCase();

  if (format === 'pdf' || cleanUrl.endsWith('.pdf')) {
    return 'pdf';
  }
  if (
    ['png', 'jpg', 'jpeg', 'webp'].includes(format) ||
    /\.(png|jpe?g|webp)$/i.test(cleanUrl)
  ) {
    return 'image';
  }
  return 'other';
}

function formatFileSize(bytes?: number): string | null {
  if (typeof bytes !== 'number' || Number.isNaN(bytes) || bytes <= 0) {
    return null;
  }
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatIssueDate(isoDate?: string): string {
  if (!isoDate) return '—';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

function getStatusPillClasses(status: OfferStatus): string {
  switch (status.toLowerCase()) {
    case 'approved':
      return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/25';
    case 'sent':
      return 'bg-indigo-50 text-indigo-700 ring-indigo-600/20 dark:bg-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-400/25';
    case 'draft':
      return 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/25';
    default:
      return 'bg-slate-100 text-slate-700 ring-slate-600/20 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-600/40';
  }
}

export function OfferLetterVerification({
  companyId = DEFAULT_COMPANY_ID,
  initialReference = '',
  apiBaseUrl = DEFAULT_API_BASE_URL,
  embedded = false,
  theme = 'indigo',
}: OfferLetterVerificationProps) {
  const isVetro = theme === 'vetro';
  const [referenceInput, setReferenceInput] = useState(
    initialReference.trim().toUpperCase()
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offer, setOffer] = useState<OfferRecord | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [imageLoadFailed, setImageLoadFailed] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const verifyOffer = async (rawReference: string) => {
    const normalizedRef = rawReference.trim().toUpperCase();
    setReferenceInput(normalizedRef);

    if (!normalizedRef) {
      setOffer(null);
      setError('Please enter an Offer Letter Reference Number (e.g., OFF-2026-CZY9LD).');
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);
    setImageLoadFailed(false);

    try {
      const endpoint = new URL('/api/v1/public/offers', apiBaseUrl);
      endpoint.searchParams.set('companyId', companyId);
      endpoint.searchParams.set('reference', normalizedRef);

      const response = await fetch(endpoint.toString(), {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
      });

      let payload: OfferApiResponse | null = null;
      try {
        payload = (await response.json()) as OfferApiResponse;
      } catch {
        payload = null;
      }

      if (!response.ok || !payload || !payload.success) {
        const message =
          payload && 'message' in payload && payload.message
            ? payload.message
            : response.status === 404
              ? 'Offer not found. Please check the reference number and try again.'
              : 'Unable to verify this reference number right now. Please try again.';
        setOffer(null);
        setError(message);
        return;
      }

      setOffer(payload.data);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setOffer(null);
      setError(
        'Network error while connecting to the verification service. Please check your connection and try again.'
      );
    } finally {
      if (abortControllerRef.current === controller) {
        setLoading(false);
      }
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void verifyOffer(referenceInput);
  };

  const handleCopyReference = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const fileKind = detectFileKind(offer?.file);
  const formattedSize = formatFileSize(offer?.file?.size);

  return (
    <section
      id={embedded ? 'offer-verification' : undefined}
      aria-labelledby="offer-verification-heading"
      className={
        embedded
          ? 'w-full'
          : isVetro
            ? 'min-h-screen w-full bg-[#F7F4EE] text-[#30251F] py-10 px-4 sm:px-6 lg:px-8'
            : 'min-h-screen w-full bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 py-10 px-4 sm:px-6 lg:px-8 transition-colors'
      }
    >
      <div className={embedded ? 'mx-auto max-w-5xl space-y-8' : 'mx-auto max-w-4xl space-y-8'}>
        {/* Executive Header */}
        <header className="text-center space-y-3">
          <div
            className={
              isVetro
                ? 'inline-flex items-center gap-2 rounded-full bg-[#E8DFD3]/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#5E624D] ring-1 ring-inset ring-[#30251F]/12'
                : 'inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-700 ring-1 ring-inset ring-indigo-600/20 dark:bg-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-400/25'
            }
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Official Document Verification Portal</span>
          </div>

          <h2
            id="offer-verification-heading"
            className={
              isVetro
                ? 'font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#30251F]'
                : 'text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white'
            }
          >
            Offer Letter Verification &amp; Reference Check
          </h2>

          <p
            className={
              isVetro
                ? 'mx-auto max-w-2xl text-sm sm:text-base text-[#6A5D54]'
                : 'mx-auto max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400'
            }
          >
            Enter your official Offer Letter Reference Number to verify authenticity,
            confirm issuing company details, and preview or download your document.
          </p>
        </header>

        {/* Centered Search Bar */}
        <div
          className={
            isVetro
              ? 'rounded-2xl bg-[#FFFFFF] p-4 sm:p-6 shadow-sm ring-1 ring-[#30251F]/12'
              : 'rounded-2xl bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800'
          }
        >
          <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <label htmlFor="offer-reference-input" className="sr-only">
                Offer Letter Reference Number
              </label>
              <Search
                className={
                  isVetro
                    ? 'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#6A5D54]/70'
                    : 'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 dark:text-slate-500'
                }
                aria-hidden="true"
              />
              <input
                id="offer-reference-input"
                type="text"
                value={referenceInput}
                onChange={(e) => {
                  setReferenceInput(e.target.value.toUpperCase());
                  if (error) setError(null);
                }}
                placeholder="Enter Reference Number (e.g., OFF-2026-CZY9LD)"
                autoComplete="off"
                spellCheck={false}
                className={
                  isVetro
                    ? 'w-full rounded-xl border border-[#30251F]/18 bg-[#F7F4EE]/55 py-3.5 pl-11 pr-10 text-sm sm:text-base font-mono tracking-wider text-[#30251F] placeholder:font-sans placeholder:tracking-normal placeholder:text-[#6A5D54]/65 focus:border-[#777B62] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#777B62]/20 transition'
                    : 'w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60 py-3.5 pl-11 pr-10 text-sm sm:text-base font-mono tracking-wider text-slate-900 dark:text-slate-100 placeholder:font-sans placeholder:tracking-normal placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition'
                }
              />
              {referenceInput && (
                <button
                  type="button"
                  onClick={() => {
                    setReferenceInput('');
                    setError(null);
                  }}
                  aria-label="Clear reference input"
                  className={
                    isVetro
                      ? 'absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#6A5D54] hover:bg-[#E8DFD3]/70 hover:text-[#30251F] transition cursor-pointer'
                      : 'absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300 transition cursor-pointer'
                  }
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className={
                isVetro
                  ? 'inline-flex items-center justify-center gap-2 rounded-xl bg-[#30251F] px-6 py-3.5 text-sm font-semibold text-[#F7F4EE] shadow-sm hover:bg-[#777B62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30251F] disabled:opacity-65 disabled:cursor-not-allowed transition cursor-pointer shrink-0'
                  : 'inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-65 disabled:cursor-not-allowed transition cursor-pointer shrink-0'
              }
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Verify Reference</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Loading State */}
        {loading && (
          <div
            role="status"
            aria-live="polite"
            className={
              isVetro
                ? 'flex flex-col items-center justify-center rounded-2xl bg-[#FFFFFF] p-12 shadow-sm ring-1 ring-[#30251F]/12 text-center'
                : 'flex flex-col items-center justify-center rounded-2xl bg-white dark:bg-slate-900 p-12 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 text-center'
            }
          >
            <Loader2
              className={
                isVetro
                  ? 'h-8 w-8 animate-spin text-[#777B62] mb-3'
                  : 'h-8 w-8 animate-spin text-indigo-600 dark:text-indigo-400 mb-3'
              }
            />
            <p className={isVetro ? 'text-sm font-medium text-[#30251F]' : 'text-sm font-medium text-slate-900 dark:text-slate-100'}>
              Verifying official offer record...
            </p>
            <p className={isVetro ? 'text-xs text-[#6A5D54] mt-1' : 'text-xs text-slate-500 dark:text-slate-400 mt-1'}>
              Checking reference <span className="font-mono">{referenceInput.trim()}</span>
            </p>
          </div>
        )}

        {/* Error Banner */}
        {!loading && error && (
          <div
            role="alert"
            className="flex items-start gap-3.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 sm:p-5 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200 shadow-xs"
          >
            <AlertCircle
              className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5"
              aria-hidden="true"
            />
            <div className="text-sm">
              <p className="font-semibold">Verification Failed</p>
              <p className="mt-0.5 text-rose-800/90 dark:text-rose-200/85">{error}</p>
            </div>
          </div>
        )}

        {/* Success Result Card + Document Viewer */}
        {!loading && offer && (
          <article
            className={
              isVetro
                ? 'overflow-hidden rounded-2xl bg-[#FFFFFF] shadow-md ring-1 ring-[#30251F]/12'
                : 'overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-md ring-1 ring-slate-200 dark:ring-slate-800'
            }
          >
            {/* Result Card Header */}
            <div
              className={
                isVetro
                  ? 'border-b border-[#30251F]/10 bg-[#F7F4EE]/80 px-6 py-5'
                  : 'border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 px-6 py-5'
              }
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        Verified Record
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${getStatusPillClasses(
                          offer.status
                        )}`}
                      >
                        {offer.status}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center gap-2">
                      <h3
                        className={
                          isVetro
                            ? 'font-mono text-xl sm:text-2xl font-bold tracking-wide text-[#30251F]'
                            : 'font-mono text-xl sm:text-2xl font-bold tracking-wide text-slate-900 dark:text-white'
                        }
                      >
                        {offer.reference}
                      </h3>
                      <button
                        type="button"
                        onClick={() => void handleCopyReference(offer.reference)}
                        aria-label="Copy reference number"
                        className={
                          isVetro
                            ? 'inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#6A5D54] hover:bg-[#E8DFD3]/70 hover:text-[#30251F] transition cursor-pointer'
                            : 'inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-200/70 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition cursor-pointer'
                        }
                      >
                        {copiedRef ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div
                  className={
                    isVetro
                      ? 'flex items-center gap-2 text-sm text-[#6A5D54] sm:text-right'
                      : 'flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 sm:text-right'
                  }
                >
                  <Calendar className="h-4 w-4 opacity-65 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-xs uppercase tracking-wide opacity-70 block">
                      Issue Date
                    </span>
                    <span className={isVetro ? 'font-medium text-[#30251F]' : 'font-medium text-slate-900 dark:text-slate-100'}>
                      {formatIssueDate(offer.createdAt)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Company & Record Metadata */}
            <div
              className={
                isVetro
                  ? 'grid grid-cols-1 md:grid-cols-2 gap-6 px-6 py-6 border-b border-[#30251F]/10'
                  : 'grid grid-cols-1 md:grid-cols-2 gap-6 px-6 py-6 border-b border-slate-200 dark:border-slate-800'
              }
            >
              <div className="space-y-3">
                <p className={isVetro ? 'text-xs font-semibold uppercase tracking-wider text-[#777B62]' : 'text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400'}>
                  Issuing Organization
                </p>
                <div className="flex items-start gap-3">
                  <div
                    className={
                      isVetro
                        ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E8DFD3]/70 text-[#30251F]'
                        : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'
                    }
                  >
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5 text-sm">
                    <p className={isVetro ? 'font-semibold text-[#30251F]' : 'font-semibold text-slate-900 dark:text-white'}>
                      {offer.company?.name || 'Issuing Company'}
                    </p>
                    {offer.company?.email && (
                      <p className={isVetro ? 'flex items-center gap-2 text-[#6A5D54]' : 'flex items-center gap-2 text-slate-600 dark:text-slate-400'}>
                        <Mail className="h-3.5 w-3.5 opacity-65" aria-hidden="true" />
                        <a
                          href={`mailto:${offer.company.email}`}
                          className={isVetro ? 'hover:text-[#30251F] transition-colors' : 'hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors'}
                        >
                          {offer.company.email}
                        </a>
                      </p>
                    )}
                    {offer.company?.phone && (
                      <p className={isVetro ? 'flex items-center gap-2 text-[#6A5D54]' : 'flex items-center gap-2 text-slate-600 dark:text-slate-400'}>
                        <Phone className="h-3.5 w-3.5 opacity-65" aria-hidden="true" />
                        <a
                          href={`tel:${offer.company.phone}`}
                          className={isVetro ? 'hover:text-[#30251F] transition-colors' : 'hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors'}
                        >
                          {offer.company.phone}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <p className={isVetro ? 'text-xs font-semibold uppercase tracking-wider text-[#777B62]' : 'text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400'}>
                  Document Details
                </p>
                <div
                  className={
                    isVetro
                      ? 'rounded-xl bg-[#F7F4EE]/75 p-3.5 ring-1 ring-[#30251F]/10 space-y-1.5 text-sm'
                      : 'rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5 ring-1 ring-slate-200/80 dark:ring-slate-800 space-y-1.5 text-sm'
                  }
                >
                  <div className={isVetro ? 'flex items-center gap-2 font-medium text-[#30251F]' : 'flex items-center gap-2 font-medium text-slate-900 dark:text-slate-100'}>
                    {fileKind === 'image' ? (
                      <ImageIcon className={isVetro ? 'h-4 w-4 text-[#777B62] shrink-0' : 'h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0'} />
                    ) : (
                      <FileText className={isVetro ? 'h-4 w-4 text-[#777B62] shrink-0' : 'h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0'} />
                    )}
                    <span className="truncate">
                      {offer.file?.originalName || 'Official_Offer_Document'}
                    </span>
                  </div>
                  <div className={isVetro ? 'flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6A5D54]' : 'flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400'}>
                    {offer.file?.format && (
                      <span className="uppercase font-medium">{offer.file.format}</span>
                    )}
                    {formattedSize && <span>{formattedSize}</span>}
                    {offer.notes && <span>• {offer.notes}</span>}
                  </div>
                </div>
              </div>
            </div>

            {/* Document Viewer Section */}
            <div className="p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h4 className={isVetro ? 'text-xs font-semibold uppercase tracking-wider text-[#30251F]' : 'text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300'}>
                  Document Preview
                </h4>

                {offer.file?.url && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={offer.file.url}
                      target="_blank"
                      rel="noreferrer"
                      className={
                        isVetro
                          ? 'inline-flex items-center gap-2 rounded-xl bg-[#30251F] px-4 py-2 text-xs sm:text-sm font-semibold text-[#F7F4EE] shadow-xs hover:bg-[#777B62] transition-colors'
                          : 'inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition-colors'
                      }
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {fileKind === 'pdf' ? 'Open / Download PDF' : 'Open / Download Document'}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {offer.file?.url ? (
                fileKind === 'pdf' ? (
                  <iframe
                    src={offer.file.url}
                    title={`Offer Letter ${offer.reference}`}
                    className="w-full h-[600px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white"
                  />
                ) : fileKind === 'image' && !imageLoadFailed ? (
                  <div
                    className={
                      isVetro
                        ? 'rounded-xl border border-[#30251F]/12 bg-[#F7F4EE]/60 p-4'
                        : 'rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-4'
                    }
                  >
                    <img
                      src={offer.file.url}
                      alt="Offer Document"
                      onError={() => setImageLoadFailed(true)}
                      className="max-h-[600px] w-auto object-contain mx-auto rounded-xl shadow"
                    />
                  </div>
                ) : (
                  <div
                    className={
                      isVetro
                        ? 'flex flex-col items-center justify-center rounded-xl border border-dashed border-[#30251F]/25 bg-[#F7F4EE]/60 p-10 text-center'
                        : 'flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/50 p-10 text-center'
                    }
                  >
                    <FileText className="h-10 w-10 opacity-50 mb-3" />
                    <p className={isVetro ? 'text-sm font-medium text-[#30251F]' : 'text-sm font-medium text-slate-900 dark:text-slate-100'}>
                      Inline preview is unavailable for this file format.
                    </p>
                    <p className={isVetro ? 'text-xs text-[#6A5D54] mt-1 mb-4' : 'text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4'}>
                      Use the direct download link below to view the official document.
                    </p>
                    <a
                      href={offer.file.url}
                      target="_blank"
                      rel="noreferrer"
                      className={
                        isVetro
                          ? 'inline-flex items-center gap-2 rounded-xl bg-[#30251F] px-5 py-2.5 text-sm font-semibold text-[#F7F4EE] hover:bg-[#777B62] transition-colors'
                          : 'inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors'
                      }
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Official Document</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )
              ) : (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  No document file URL was attached to this offer record.
                </div>
              )}
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

export default OfferLetterVerification;
