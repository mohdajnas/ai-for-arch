import React, { useState } from 'react';
import { PageError, PageLoading } from '../components/PageState';
import { useApiQuery } from '../hooks/useApiQuery';
import { api } from '../lib/api';
import { formatCurrency } from '../lib/formatters';

export default function PaymentManagement() {
  const { data, setData, loading, error, reload } = useApiQuery(() => api.getPayments(), []);
  const [currency, setCurrency] = useState('INR');
  const [authorizing, setAuthorizing] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  if (loading) return <PageLoading />;
  if (error) return <PageError error={error} onRetry={reload} />;

  const { project, draws, activeDraw } = data;
  const usdRate = project.usd_rate || 84;
  const paidPct = ((project.paid_to_date_inr / project.total_contract_inr) * 100).toFixed(1);
  const verificationPct = (
    (project.in_verification_inr / project.total_contract_inr) *
    100
  ).toFixed(1);
  const scheduledPct = Math.max(
    0,
    (100 - Number(paidPct) - Number(verificationPct)).toFixed(1)
  );
  const paidCount = draws.filter((d) => d.status === 'paid').length;
  const remainingCount = draws.length - paidCount;

  const handleAuthorizeDraw = async () => {
    if (!activeDraw) return;
    setAuthorizing(true);
    try {
      const res = await api.authorizeDraw(activeDraw.id);
      setData((prev) => ({
        ...prev,
        project: res.project,
        draws: prev.draws.map((d) => (d.id === res.draw.id ? res.draw : d)),
        activeDraw: null,
      }));
      showToast(`Draw #${activeDraw.draw_number} authorized & recorded in D1.`);
    } catch (err) {
      showToast(err.message);
    } finally {
      setAuthorizing(false);
    }
  };

  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 bg-surface px-gutter">
      <div className="flex flex-col w-full space-y-4">
        {/* Financial Mode & Escrow Security Status Pill */}
        <div className="flex items-center justify-between gap-space-sm pt-1">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low shadow-sm">
            <span
              className="material-symbols-outlined text-[16px] text-secondary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified_user
            </span>
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider">
              {project.escrow_provider}
            </span>
          </div>
          <div className="flex items-center gap-1 p-0.5 rounded-full bg-surface-container shadow-inner">
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              className={`px-2.5 py-1 rounded-full text-label-caps font-label-caps transition-all ${
                currency === 'INR'
                  ? 'text-on-primary bg-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              INR (₹)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`px-2.5 py-1 rounded-full text-label-caps font-label-caps transition-all ${
                currency === 'USD'
                  ? 'text-on-primary bg-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              USD ($)
            </button>
          </div>
        </div>

        {/* 1. HERO FINANCIAL OVERVIEW CARD */}
        <div className="relative overflow-hidden rounded-xl bg-primary text-on-primary p-space-lg shadow-xl">
          <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-secondary/15 blur-2xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-tertiary-fixed-dim/10 blur-xl pointer-events-none" />
          <div className="relative z-10 flex flex-col space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-label-caps text-label-caps text-on-primary-container uppercase tracking-wider block">
                  Total Contract Value
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="font-display-numeral-mobile text-display-numeral-mobile font-extrabold tracking-tight text-on-primary">
                    {formatCurrency(project.total_contract_inr, currency, usdRate)}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-primary-container">
                    {currency}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container text-tertiary-fixed font-label-md text-label-md">
                <span className="material-symbols-outlined text-[15px]">security</span>
                <span>{project.escrow_tier}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="h-2.5 w-full bg-primary-container rounded-full overflow-hidden flex p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-secondary-container to-secondary rounded-full transition-all duration-700"
                  style={{ width: `${paidPct}%` }}
                />
                <div
                  className="h-full bg-secondary-fixed/30 rounded-full ml-1"
                  style={{ width: `${verificationPct}%` }}
                />
              </div>
              <div className="flex justify-between font-label-caps text-label-caps text-on-primary-container">
                <span>{paidPct}% Disbursed</span>
                <span>{verificationPct}% In Verification</span>
                <span>{scheduledPct}% Scheduled</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-3 rounded-lg bg-primary-container/80 flex flex-col">
                <div className="flex items-center gap-1 text-tertiary-fixed text-label-caps font-label-caps uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed" />
                  Paid to Date
                </div>
                <span className="font-headline-sm text-headline-sm text-on-primary mt-0.5">
                  {formatCurrency(project.paid_to_date_inr, currency, usdRate)}
                </span>
                <span className="font-body-sm text-body-sm text-on-primary-container">
                  {paidCount} Draws Completed
                </span>
              </div>
              <div className="p-3 rounded-lg bg-primary-container/80 flex flex-col">
                <div className="flex items-center gap-1 text-secondary-container text-label-caps font-label-caps uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary-container" />
                  Remaining Escrow
                </div>
                <span className="font-headline-sm text-headline-sm text-on-primary mt-0.5">
                  {formatCurrency(project.remaining_inr, currency, usdRate)}
                </span>
                <span className="font-body-sm text-body-sm text-on-primary-container">
                  {remainingCount} Milestones Left
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. UPCOMING MILESTONE DUE CARD */}
        {activeDraw && (
          <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-md space-y-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-secondary-container to-secondary" />
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
                <span className="font-label-caps text-label-caps text-secondary uppercase font-bold tracking-wider">
                  Draw #{activeDraw.draw_number} • Active Milestone
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label-caps text-label-caps font-bold">
                {activeDraw.due_date_label}
              </span>
            </div>

            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                {activeDraw.short_title}
              </h2>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="font-display-numeral-mobile text-display-numeral-mobile text-on-surface font-extrabold">
                  {formatCurrency(activeDraw.amount_inr, currency, usdRate)}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  milestone tranche
                </span>
              </div>
            </div>

            {activeDraw.verification_note && (
              <div className="p-2.5 rounded-lg bg-surface-container-low flex items-start gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                  verified
                </span>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface font-semibold">
                    Dual Engineering Verification Passed
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {activeDraw.verification_note}
                  </span>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                disabled={authorizing}
                onClick={handleAuthorizeDraw}
                className="w-full h-12 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 hover:bg-on-primary-fixed-variant active:scale-[0.98] transition-all shadow-sm"
              >
                <span>
                  {authorizing ? 'Authorizing Escrow Release...' : 'Review & Authorize Draw'}
                </span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
              <a
                href={api.getDocumentDownloadUrl('doc-1')}
                download
                className="w-full h-10 rounded-xl bg-surface-container-low text-on-surface font-label-md text-label-md flex items-center justify-center gap-1.5 hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  assignment_turned_in
                </span>
                <span>Inspect Milestone Sign-Off Sheet (PDF)</span>
              </a>
            </div>
          </div>
        )}

        {/* 3. MILESTONE PAYMENT SCHEDULE */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-secondary text-[20px]">
                account_tree
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Payment Schedule</h3>
            </div>
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              {draws.length} Tranches Total
            </span>
          </div>

          <div className="space-y-2">
            {draws.map((draw) => {
              const isPaid = draw.status === 'paid';
              const isPending = draw.status === 'pending';
              const displayAmt =
                currency === 'INR' && draw.display_amount_override
                  ? draw.display_amount_override
                  : formatCurrency(draw.amount_inr, currency, usdRate);

              return (
                <div
                  key={draw.id}
                  className={`p-3.5 rounded-xl flex items-center justify-between gap-3 ${
                    isPending
                      ? 'bg-surface-container-high shadow-md'
                      : isPaid
                        ? 'bg-surface-container-lowest shadow-sm'
                        : 'bg-surface-container-low opacity-80'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    {isPaid ? (
                      <div className="w-8 h-8 rounded-full bg-tertiary-fixed/30 flex items-center justify-center shrink-0 text-on-tertiary-fixed mt-0.5">
                        <span className="material-symbols-outlined text-[18px]">check</span>
                      </div>
                    ) : isPending ? (
                      <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0 mt-0.5">
                        <span className="material-symbols-outlined text-[18px]">pending</span>
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center shrink-0 text-on-surface-variant mt-0.5">
                        <span className="font-label-caps text-label-caps font-bold">
                          0{draw.draw_number}
                        </span>
                      </div>
                    )}

                    <div className="min-w-0 flex flex-col">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`font-label-md text-label-md text-on-surface truncate ${
                            isPending
                              ? 'font-bold'
                              : isPaid
                                ? 'font-semibold'
                                : 'font-medium'
                          }`}
                        >
                          {draw.title}
                        </span>
                        {(isPaid || isPending) && (
                          <span
                            className={`px-2 py-0.5 rounded-full font-label-caps text-label-caps font-bold ${
                              isPending
                                ? 'bg-secondary-container text-on-secondary-container'
                                : 'bg-surface-container-high text-on-tertiary-container'
                            }`}
                          >
                            {draw.status_badge}
                          </span>
                        )}
                      </div>
                      <span
                        className={`font-body-sm text-body-sm ${
                          isPending ? 'text-secondary font-medium' : 'text-on-surface-variant'
                        }`}
                      >
                        {draw.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0">
                    <span
                      className={`font-label-lg text-label-lg ${
                        isPending
                          ? 'font-extrabold text-secondary'
                          : isPaid
                            ? 'font-bold text-on-surface'
                            : 'font-semibold text-on-surface-variant'
                      }`}
                    >
                      {displayAmt}
                    </span>
                    {isPaid && draw.amount_inr > 0 ? (
                      <a
                        href={api.getDocumentDownloadUrl('doc-2')}
                        download
                        className="flex items-center gap-0.5 text-secondary text-label-caps font-label-caps hover:underline mt-0.5"
                      >
                        <span>Receipt</span>
                        <span className="material-symbols-outlined text-[13px]">download</span>
                      </a>
                    ) : isPaid && draw.verification_note ? (
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {draw.verification_note}
                      </span>
                    ) : isPending ? (
                      <span className="font-label-caps text-label-caps text-on-surface-variant">
                        Pending
                      </span>
                    ) : (
                      <span className="font-label-caps text-label-caps text-outline">
                        {draw.status_badge}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. QUICK FINANCIAL ACTIONS */}
        <div className="space-y-2 pt-2">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase px-1">
            Financial Documents &amp; Tools
          </span>
          <div className="grid grid-cols-1 gap-2">
            <a
              href={api.getDocumentDownloadUrl('doc-2')}
              download
              className="w-full p-3.5 rounded-xl bg-surface-container-lowest shadow-sm flex items-center justify-between hover:bg-surface-container-low transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[20px]">receipt_long</span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-label-md text-label-md text-on-surface font-semibold">
                    Download Master Tax Invoice (GST)
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Cumulative draws 1-4 with ITC input data
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline text-[20px]">
                chevron_right
              </span>
            </a>

            <div className="w-full p-3.5 rounded-xl bg-surface-container-lowest shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[20px]">account_balance</span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-label-md text-label-md text-on-surface font-semibold">
                    Escrow Account Specifications
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {project.escrow_account_masked}
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline text-[20px]">verified</span>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-inverse-surface text-inverse-on-surface font-label-md text-label-md shadow-xl flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
            check_circle
          </span>
          <span>{toast}</span>
        </div>
      )}
    </main>
  );
}
