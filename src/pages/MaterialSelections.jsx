import React, { useState } from 'react';
import { PageError, PageLoading } from '../components/PageState';
import { useApiQuery } from '../hooks/useApiQuery';
import { api } from '../lib/api';

export default function MaterialSelections() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { data, setData, loading, error, reload } = useApiQuery(
    () => api.getMaterials(selectedCategory),
    [selectedCategory]
  );
  const [visitModalOpen, setVisitModalOpen] = useState(false);
  const [visitDate, setVisitDate] = useState('Saturday, 3 Oct 2026 • 11:00 AM');
  const [visitNotes, setVisitNotes] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  if (loading && !data) return <PageLoading />;
  if (error) return <PageError error={error} onRetry={reload} />;

  const { categories, materials, deadlines, summary } = data;
  const pendingItems = materials.filter((m) => m.status === 'pending');
  const approvedItems = materials.filter((m) => m.status === 'approved');
  const progressPct = Math.round((summary.chosenCount / summary.totalPortfolioCount) * 100);

  const handleApprove = async (item) => {
    try {
      const res = await api.approveMaterial(item.id);
      setData((prev) => ({
        ...prev,
        materials: prev.materials.map((m) => (m.id === item.id ? res.material : m)),
        summary: {
          ...prev.summary,
          chosenCount: Math.min(prev.summary.totalPortfolioCount, prev.summary.chosenCount + 1),
          pendingCount: Math.max(0, prev.summary.pendingCount - 1),
        },
      }));
      showToast(`${item.title} approved & locked in D1.`);
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleRequestAlt = async (item) => {
    try {
      const res = await api.requestMaterialAlternative(item.id);
      setData((prev) => ({
        ...prev,
        materials: prev.materials.map((m) => (m.id === item.id ? res.material : m)),
      }));
      showToast(`Alternative options requested for ${item.title}.`);
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleScheduleVisit = async (e) => {
    e.preventDefault();
    try {
      await api.scheduleStudioVisit(visitDate, visitNotes);
      setVisitModalOpen(false);
      setVisitNotes('');
      showToast(`Material Studio Visit booked for ${visitDate}.`);
    } catch (err) {
      showToast(err.message);
    }
  };

  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 bg-surface px-gutter">
      <div className="flex flex-col w-full pb-10">
        {/* Top Curated Hero Stats Strip */}
        <div className="flex items-center justify-between py-space-sm mb-space-sm">
          <div className="flex items-center gap-space-xs">
            <span className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
              Material Selections
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/60">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="font-label-md text-label-md text-on-secondary-container">
              {summary.pendingCount} Pending Approval
            </span>
          </div>
        </div>

        {/* Progress Overview Micro-Card */}
        <div className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-md flex flex-col gap-2.5">
          <div className="flex justify-between items-center text-on-surface-variant font-label-md text-label-md">
            <span>Architectural Spec Portfolio</span>
            <span className="text-on-surface font-semibold">
              {summary.chosenCount} of {summary.totalPortfolioCount} Chosen
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-secondary to-tertiary-fixed-dim rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex justify-between items-center pt-0.5">
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Allowance Balance Variance:{' '}
              <strong className="text-secondary font-semibold">{summary.allowanceVariance}</strong>
            </span>
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className="font-label-md text-label-md text-secondary hover:underline flex items-center gap-0.5"
            >
              Spec Ledger <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>
        </div>

        {/* 1. CATEGORY CHIPS */}
        <div className="w-full -mx-gutter px-gutter overflow-x-auto no-scrollbar py-1 mb-space-lg flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`flex-shrink-0 px-4 py-2 rounded-full font-label-md text-label-md shadow-sm transition-all duration-150 ${
              selectedCategory === 'all'
                ? 'bg-on-primary-fixed text-on-primary'
                : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
            }`}
          >
            All ({summary.totalPortfolioCount})
          </button>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`flex-shrink-0 px-3.5 py-2 rounded-full font-label-md text-label-md flex items-center gap-1.5 transition-all duration-150 shadow-sm ${
                  isActive
                    ? 'bg-on-primary-fixed text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* 2. PENDING APPROVAL SECTION */}
        <section className="flex flex-col gap-space-md mb-space-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Needs Your Review
              </h2>
            </div>
            <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
              Action Required
            </span>
          </div>

          {pendingItems.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-xl p-5 text-center shadow-sm">
              <p className="font-body-md text-body-md text-on-surface-variant">
                All specifications in this category are approved!
              </p>
            </div>
          ) : (
            pendingItems.map((item) => (
              <article
                key={item.id}
                className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm transition-all duration-300 flex flex-col gap-space-md"
              >
                <div className="flex items-start gap-space-md">
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt={item.title}
                      src={item.image_url}
                    />
                    {item.image_badge && (
                      <span className="absolute bottom-1 right-1 bg-on-primary-fixed/80 text-on-primary text-[10px] px-1.5 py-0.5 rounded backdrop-blur-sm">
                        {item.image_badge}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps">
                        {item.location_tag}
                      </span>
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container text-secondary font-label-md text-label-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        <span>{item.alternative_requested ? 'Alt Requested' : 'Pending'}</span>
                      </div>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface truncate">
                      {item.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-1 mt-0.5">
                      {item.spec_subtitle}
                    </p>
                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-surface-variant flex items-center justify-center">
                        <span className={`w-2.5 h-2.5 rounded-full ${item.finish_swatch_class}`} />
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface font-medium">
                        {item.finish_label}
                      </span>
                    </div>
                  </div>
                </div>

                {item.allowance_label_key && (
                  <div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-1">
                    <div className="flex justify-between items-center text-body-sm font-body-sm">
                      <span className="text-on-surface-variant">{item.allowance_label_key}</span>
                      <span className="text-on-surface font-medium">{item.allowance_value}</span>
                    </div>
                    <div className="flex justify-between items-center text-body-sm font-body-sm">
                      <span className="text-on-surface-variant">{item.line_item_label_key}</span>
                      <span
                        className={`font-semibold ${
                          item.line_item_tone === 'error' ? 'text-error' : 'text-secondary'
                        }`}
                      >
                        {item.line_item_value}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleApprove(item)}
                    className="flex-1 py-3 px-4 rounded-lg bg-on-primary-fixed text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    <span>Approve Selection</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRequestAlt(item)}
                    className="px-3.5 py-3 rounded-lg bg-surface-container text-on-surface font-label-md text-label-md flex items-center justify-center gap-1 active:scale-95 transition-transform hover:bg-surface-container-high"
                  >
                    <span className="material-symbols-outlined text-[18px]">tune</span>
                    <span>Request Alternative</span>
                  </button>
                </div>
              </article>
            ))
          )}
        </section>

        {/* 3. APPROVED SELECTIONS SECTION */}
        <section className="flex flex-col gap-space-sm mb-space-xl">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]">verified</span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Approved Specifications
              </h2>
            </div>
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
              Locked into Order
            </span>
          </div>

          {approvedItems.map((item) => (
            <div
              key={item.id}
              className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex items-center justify-between gap-space-md"
            >
              <div className="flex items-center gap-space-md min-w-0">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container">
                  <img
                    className="w-full h-full object-cover"
                    alt={item.title}
                    src={item.image_url}
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-secondary-container/50 text-on-secondary-container font-label-caps text-label-caps">
                      {item.production_stage_label || 'Approved'}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {item.approved_date_label}
                    </span>
                  </div>
                  <h4 className="font-label-lg text-label-lg text-on-surface truncate mt-0.5">
                    {item.title}
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    {item.spec_subtitle}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-surface-container text-secondary flex-shrink-0">
                <span className="material-symbols-outlined text-[18px]">verified</span>
              </div>
            </div>
          ))}
        </section>

        {/* 4. UPCOMING SELECTIONS DEADLINES */}
        <section className="flex flex-col gap-space-sm mb-space-xl">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                calendar_clock
              </span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Procurement Deadlines
              </h2>
            </div>
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
              Critical Path
            </span>
          </div>

          {deadlines.map((dl) => (
            <div
              key={dl.id}
              className="w-full bg-surface-container-low rounded-xl p-space-md flex items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-on-surface flex-shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[20px]">{dl.icon}</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <h4 className="font-label-lg text-label-lg text-on-surface truncate">
                    {dl.title}
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{dl.subtitle}</p>
                </div>
              </div>
              <div className="flex flex-col items-end flex-shrink-0">
                <span
                  className={`font-label-md text-label-md font-semibold ${
                    dl.is_urgent ? 'text-secondary' : 'text-on-surface'
                  }`}
                >
                  {dl.due_label}
                </span>
                <span className="font-label-caps text-label-caps text-on-surface-variant">
                  {dl.season_label}
                </span>
              </div>
            </div>
          ))}
        </section>

        {/* Material Studio Visit Action Banner */}
        <div className="w-full bg-primary-container text-on-primary rounded-xl p-space-lg shadow-md relative overflow-hidden flex flex-col gap-space-sm mb-6">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-secondary/20 pointer-events-none blur-xl" />
          <div className="flex items-center gap-2 text-secondary-container">
            <span className="material-symbols-outlined text-[20px]">storefront</span>
            <span className="font-label-caps text-label-caps uppercase tracking-wider">
              Experience Center Walkthrough
            </span>
          </div>
          <h3 className="font-headline-sm text-headline-sm text-on-primary">
            Touch &amp; Feel Physical Swatches
          </h3>
          <p className="font-body-sm text-body-sm text-surface-container-high max-w-[85%]">
            Inspect live slab bookmatching and tactile metal swatches with your project architect at
            the BuildCraft Materials Lab.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setVisitModalOpen(true)}
              className="w-full py-3.5 px-4 rounded-lg bg-surface-container-lowest text-on-primary-fixed font-label-lg text-label-lg font-semibold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-sm"
            >
              <span>Schedule Material Studio Visit</span>
              <span className="material-symbols-outlined text-[18px]">location_on</span>
            </button>
          </div>
        </div>
      </div>

      {/* Studio Visit Modal */}
      {visitModalOpen && (
        <div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <form
            onSubmit={handleScheduleVisit}
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Book Materials Lab Session
              </h3>
              <button
                type="button"
                onClick={() => setVisitModalOpen(false)}
                className="text-on-surface-variant"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <input
              type="text"
              value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)}
              className="w-full rounded-xl bg-surface-container-low p-3 font-body-md text-body-md text-on-surface focus:outline-none"
            />
            <textarea
              rows={2}
              value={visitNotes}
              onChange={(e) => setVisitNotes(e.target.value)}
              placeholder="Swatches or slabs you want staged (e.g., Bottochino Classico Lot #409)"
              className="w-full rounded-xl bg-surface-container-low p-3 font-body-md text-body-md text-on-surface focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setVisitModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-surface-container text-on-surface font-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary text-on-primary font-label-md"
              >
                Confirm Visit
              </button>
            </div>
          </form>
        </div>
      )}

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
