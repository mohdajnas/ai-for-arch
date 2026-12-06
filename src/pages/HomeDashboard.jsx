import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PageError, PageLoading } from '../components/PageState';
import { useApiQuery } from '../hooks/useApiQuery';
import { api } from '../lib/api';
import { formatCurrency, formatLakhs } from '../lib/formatters';

export default function HomeDashboard() {
  const navigate = useNavigate();
  const { data, setData, loading, error, reload } = useApiQuery(() => api.getDashboard(), []);
  const [toast, setToast] = useState(null);
  const [architectModalOpen, setArchitectModalOpen] = useState(false);
  const [architectNote, setArchitectNote] = useState('');
  const [submittingNote, setSubmittingNote] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  if (loading) return <PageLoading />;
  if (error) return <PageError error={error} onRetry={reload} />;

  const { project, stages, featuredLog, recentPhotos, actions, activeDraw } = data;
  const paidPct = project.total_contract_inr
    ? ((project.paid_to_date_inr / project.total_contract_inr) * 100).toFixed(1)
    : '0.0';
  const verificationPct = project.total_contract_inr
    ? ((project.in_verification_inr / project.total_contract_inr) * 100).toFixed(1)
    : '0.0';
  const pendingActionCount = actions.filter((a) => a.status === 'pending').length;

  const handleConfirmAction = async (actionId) => {
    try {
      const res = await api.confirmHomeAction(actionId, 'completed');
      setData((prev) => ({
        ...prev,
        actions: prev.actions.map((a) => (a.id === actionId ? res.action : a)),
      }));
      showToast('Walkthrough video stream confirmed in D1.');
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleSendArchitectNote = async (e) => {
    e.preventDefault();
    if (!architectNote.trim()) return;
    setSubmittingNote(true);
    try {
      await api.createFieldNote({
        authorName: `${project.owner_name} (Homeowner)`,
        recipient: 'Sarah Lin • Lead Architect',
        context: 'Sanitary Fittings Inquiry',
        message: architectNote.trim(),
      });
      setArchitectNote('');
      setArchitectModalOpen(false);
      showToast('Message sent to Architect & saved in D1.');
    } catch (err) {
      showToast(err.message);
    } finally {
      setSubmittingNote(false);
    }
  };

  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 bg-surface px-gutter">
      <div className="flex flex-col w-full gap-space-lg">
        {/* Welcome Subheader Context */}
        <div className="flex items-center justify-between pt-space-xs">
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">
                Project Active
              </span>
            </div>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight mt-0.5">
              Good morning, {project.owner_name}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
              {project.name} • {project.short_location}
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-surface-container-high px-space-sm py-1 rounded-full shadow-sm">
            <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
            <span className="font-label-md text-label-md text-on-surface">
              {project.approval_badge}
            </span>
          </div>
        </div>

        {/* 1. HERO PROJECT CARD */}
        <div className="relative overflow-hidden rounded-2xl bg-primary-container text-on-primary shadow-xl">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          />
          <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-secondary/30 blur-3xl pointer-events-none" />
          <div className="relative p-space-lg flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest/15 backdrop-blur-md font-label-md text-label-md text-secondary-fixed tracking-wide">
                Phase {project.current_phase_number} of {project.total_phases}
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container-highest/20 text-on-primary font-label-md text-label-md flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px] text-secondary-fixed">
                  hourglass_top
                </span>
                {project.days_remaining} days to handover
              </span>
            </div>

            <div className="flex items-center justify-between gap-space-md">
              <div className="flex flex-col min-w-0">
                <span className="font-label-caps text-label-caps text-on-primary-container uppercase tracking-widest">
                  Current Milestone
                </span>
                <h3 className="font-headline-md text-headline-md text-on-primary font-bold tracking-tight mt-0.5 leading-snug">
                  {project.current_milestone_title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-primary-container mt-1">
                  Target Handover:{' '}
                  <strong className="text-on-primary font-semibold">{project.handover_target}</strong>
                </p>
              </div>
              <div className="relative flex-shrink-0 w-20 h-20 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
                  <path
                    className="text-surface-container-highest/20"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  <path
                    className="text-secondary-fixed-dim"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray={`${project.progress_percent}, 100`}
                    strokeLinecap="round"
                    strokeWidth="3.5"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-headline-sm text-headline-sm font-bold leading-none text-on-primary">
                    {project.progress_percent}%
                  </span>
                  <span className="font-label-caps text-[9px] uppercase tracking-tight text-on-primary-container mt-0.5">
                    Done
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 pt-1">
              <div className="w-full h-2 rounded-full bg-surface-container-highest/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-secondary to-tertiary-fixed-dim"
                  style={{ width: `${project.progress_percent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-on-primary-container font-label-md text-label-md pt-0.5">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px] text-tertiary-fixed">
                    task_alt
                  </span>
                  All inspections on schedule
                </span>
                <span className="font-semibold text-on-primary">
                  {formatLakhs(project.remaining_inr)} Remaining
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. QUICK STATS ROW */}
        <div className="grid grid-cols-2 gap-space-sm">
          <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                Progress
              </span>
              <div className="w-7 h-7 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[18px]">donut_large</span>
              </div>
            </div>
            <div className="mt-2">
              <div className="font-display-numeral-mobile text-display-numeral-mobile text-on-surface font-extrabold leading-none">
                {project.progress_percent}%
              </div>
              <p className="font-label-md text-label-md text-on-tertiary-container flex items-center gap-0.5 mt-1 font-semibold">
                <span className="material-symbols-outlined text-[14px]">trending_up</span>
                {project.progress_weekly_delta}
              </p>
            </div>
          </div>

          <Link
            to="/constructiontimeline"
            className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                Timeline
              </span>
              <div className="w-7 h-7 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[18px]">calendar_month</span>
              </div>
            </div>
            <div className="mt-2">
              <div className="font-display-numeral-mobile text-display-numeral-mobile text-on-surface font-extrabold leading-none">
                {project.days_remaining}d
              </div>
              <p className="font-label-md text-label-md text-on-tertiary-container flex items-center gap-0.5 mt-1 font-semibold">
                <span className="material-symbols-outlined text-[14px]">check_circle</span>
                On track
              </p>
            </div>
          </Link>

          <Link
            to="/paymentmanagement"
            className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                Paid to Date
              </span>
              <div className="w-7 h-7 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[18px]">payments</span>
              </div>
            </div>
            <div className="mt-2">
              <div className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-extrabold leading-none">
                {formatLakhs(project.paid_to_date_inr)}
              </div>
              <p className="font-label-md text-label-md text-on-surface-variant mt-1">
                {paidPct}% settled
              </p>
            </div>
          </Link>

          <Link
            to="/projectdetails"
            className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                Current Stage
              </span>
              <div className="w-7 h-7 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <span className="material-symbols-outlined text-[18px]">bolt</span>
              </div>
            </div>
            <div className="mt-2">
              <div className="font-headline-sm text-headline-sm text-on-surface font-bold leading-tight truncate">
                {project.current_milestone_short}
              </div>
              <p className="font-label-md text-label-md text-secondary mt-1 font-semibold">
                Phase {project.current_phase_number} of {project.total_phases}
              </p>
            </div>
          </Link>
        </div>

        {/* 3. CONSTRUCTION STAGE TIMELINE */}
        <div className="flex flex-col gap-space-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
              Construction Stages
            </h3>
            <Link
              to="/constructiontimeline"
              className="font-label-md text-label-md text-secondary font-semibold hover:underline"
            >
              Step {project.current_phase_number}/{project.total_phases}
            </Link>
          </div>
          <div className="bg-surface-container-lowest p-space-md rounded-2xl shadow-sm overflow-x-auto -mx-gutter px-gutter scrollbar-none flex items-center gap-3">
            {stages.map((stage, idx) => {
              const isLast = idx === stages.length - 1;
              if (stage.status === 'completed') {
                return (
                  <div key={stage.id} className="flex items-center gap-2 flex-shrink-0 opacity-75">
                    <div className="w-7 h-7 rounded-full bg-surface-container-high flex items-center justify-center text-on-tertiary-container font-bold">
                      <span className="material-symbols-outlined text-[16px]">check</span>
                    </div>
                    <span className="font-label-md text-label-md text-on-surface whitespace-nowrap">
                      {stage.short_name}
                    </span>
                    {!isLast && <div className="w-4 h-0.5 bg-surface-container-highest" />}
                  </div>
                );
              }
              if (stage.status === 'active') {
                return (
                  <div key={stage.id} className="flex items-center gap-2 flex-shrink-0">
                    <div className="relative w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary ring-4 ring-secondary-container shadow-md">
                      <span className="w-2.5 h-2.5 rounded-full bg-secondary-fixed animate-ping absolute" />
                      <span className="w-2 h-2 rounded-full bg-secondary-fixed relative" />
                    </div>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold whitespace-nowrap">
                      {stage.short_name}
                    </span>
                    {!isLast && <div className="w-4 h-0.5 bg-surface-container-high" />}
                  </div>
                );
              }
              return (
                <div key={stage.id} className="flex items-center gap-2 flex-shrink-0 opacity-45">
                  <div className="w-6 h-6 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant font-label-caps">
                    {stage.stage_number}
                  </div>
                  <span className="font-label-md text-label-md text-on-surface-variant whitespace-nowrap">
                    {stage.short_name}
                  </span>
                  {!isLast && <div className="w-4 h-0.5 bg-surface-container-highest" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. TODAY'S CONSTRUCTION UPDATE CARD */}
        {featuredLog && (
          <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high font-label-md text-label-md text-on-surface-variant font-medium">
                {project.today_label}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container font-label-md text-label-md text-on-secondary-container font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                {featuredLog.home_badge}
              </span>
            </div>
            <div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold leading-snug">
                {featuredLog.home_title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1.5 leading-relaxed">
                {featuredLog.home_summary}
              </p>
            </div>
            {featuredLog.home_photo_url && (
              <div className="relative w-full h-48 rounded-xl overflow-hidden shadow-inner">
                <img
                  className="w-full h-full object-cover"
                  alt={featuredLog.home_photo_alt || featuredLog.home_title}
                  src={featuredLog.home_photo_url}
                />
                <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-primary-container/80 backdrop-blur-md text-on-primary font-label-caps text-label-caps flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px] text-tertiary-fixed">
                    photo_camera
                  </span>
                  {featuredLog.home_photo_caption}
                </div>
              </div>
            )}
            <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-sm">
              <div className="w-8 h-8 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center text-on-secondary font-label-md font-bold shadow-sm">
                D
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label-md text-label-md font-bold text-on-surface">
                  {featuredLog.home_pm_quote_author}
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant italic mt-0.5">
                  {featuredLog.home_pm_quote}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/dailyupdatesfeed')}
              className="w-full py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-1.5 text-on-surface font-label-lg text-label-lg font-semibold"
            >
              <span>View Detailed Daily Log</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        )}

        {/* 5. RECENT SITE PHOTOS CAROUSEL */}
        <div className="flex flex-col gap-space-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                Latest Site Photos
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-high font-label-caps text-label-caps text-on-surface-variant">
                48 Photos
              </span>
            </div>
            <Link
              to="/siteprogressgallery"
              className="font-label-md text-label-md text-secondary font-bold flex items-center"
            >
              View All →
            </Link>
          </div>
          <div className="flex gap-space-sm overflow-x-auto -mx-gutter px-gutter scrollbar-none pb-1">
            {recentPhotos.map((photo, index) => (
              <Link
                key={photo.id}
                to="/siteprogressgallery"
                className="relative w-44 flex-shrink-0 rounded-xl overflow-hidden shadow-sm bg-surface-container-lowest hover:shadow-md transition-shadow"
              >
                <div className="h-32 w-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt={photo.alt_text}
                    src={photo.image_url}
                  />
                </div>
                <div className="p-2.5 flex flex-col">
                  <span
                    className={`font-label-caps text-label-caps font-bold uppercase tracking-wider ${
                      index === 0 ? 'text-secondary' : 'text-on-surface-variant'
                    }`}
                  >
                    {photo.category}
                  </span>
                  <span className="font-label-md text-label-md text-on-surface font-medium truncate">
                    {photo.title}
                  </span>
                  <span className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">
                    {photo.home_subtitle || photo.capture_date}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 6. FINANCIAL & PAYMENT SUMMARY CARD */}
        <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-secondary">
                account_balance_wallet
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                Financial Summary
              </h3>
            </div>
            <span className="font-label-md text-label-md text-on-surface-variant">
              Escrow Protected
            </span>
          </div>

          <div className="flex items-baseline justify-between pt-1">
            <div>
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                Total Contract
              </span>
              <div className="font-display-numeral-mobile text-display-numeral-mobile text-on-surface font-extrabold tracking-tight mt-0.5">
                {formatCurrency(project.total_contract_inr)}
              </div>
            </div>
            <div className="text-right">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                Next Milestone
              </span>
              <div className="font-headline-sm text-headline-sm text-error font-bold mt-0.5">
                {activeDraw ? formatCurrency(activeDraw.amount_inr) : 'Settled'}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden flex">
              <div className="h-full bg-secondary rounded-l-full" style={{ width: `${paidPct}%` }} />
              <div
                className="h-full bg-secondary-container opacity-60"
                style={{ width: `${verificationPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-label-md text-label-md">
              <span className="flex items-center gap-1.5 text-secondary font-semibold">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                Paid: {formatCurrency(project.paid_to_date_inr)} ({paidPct}%)
              </span>
              <span className="text-on-surface-variant">
                Remaining: {formatCurrency(project.remaining_inr)}
              </span>
            </div>
          </div>

          {activeDraw && (
            <div className="p-space-sm rounded-xl bg-error-container/40 flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <span className="material-symbols-outlined text-[20px] text-error flex-shrink-0">
                  event_upcoming
                </span>
                <span className="font-body-sm text-body-sm text-on-surface font-medium truncate">
                  {formatCurrency(activeDraw.amount_inr)} due in 5 days • 10 Oct 2026
                </span>
              </div>
              <span className="font-label-caps text-label-caps text-error font-bold uppercase whitespace-nowrap ml-2">
                Draw #{activeDraw.draw_number}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => navigate('/paymentmanagement')}
            className="w-full h-12 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all shadow-md"
          >
            <span>View Payment Schedule</span>
            <span className="material-symbols-outlined text-[18px]">receipt_long</span>
          </button>
        </div>

        {/* 7. ACTIONABLE ALERTS & TASKS */}
        <div className="flex flex-col gap-space-sm pb-space-md">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
              Action Needed
            </h3>
            <span className="w-5 h-5 rounded-full bg-error text-on-error font-label-caps text-[11px] font-bold flex items-center justify-center">
              {pendingActionCount}
            </span>
          </div>

          {actions.map((action) => {
            const isWarning = action.tone === 'warning';
            const isDone = action.status === 'completed';
            return (
              <div
                key={action.id}
                className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex gap-space-sm items-start"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isWarning
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-surface-container-high text-secondary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[22px]">{action.icon}</span>
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-label-caps text-label-caps uppercase font-bold tracking-wider ${
                        isWarning ? 'text-secondary' : 'text-on-surface-variant'
                      }`}
                    >
                      {action.category_label}
                    </span>
                    <span
                      className={`font-label-caps text-label-caps font-bold ${
                        isDone
                          ? 'text-on-tertiary-container'
                          : isWarning
                            ? 'text-error'
                            : 'text-on-surface-variant font-medium'
                      }`}
                    >
                      {isDone ? 'Confirmed' : action.due_label}
                    </span>
                  </div>
                  <h4 className="font-label-lg text-label-lg text-on-surface font-bold mt-0.5 leading-snug">
                    {action.title}
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {action.description}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    {action.primary_route ? (
                      <button
                        type="button"
                        onClick={() => navigate(action.primary_route)}
                        className="px-3.5 py-1.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold hover:opacity-90 transition-opacity"
                      >
                        {action.primary_cta}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={isDone}
                        onClick={() => handleConfirmAction(action.id)}
                        className={`px-3.5 py-1.5 rounded-lg font-label-md text-label-md font-semibold transition-colors flex items-center gap-1 ${
                          isDone
                            ? 'bg-tertiary-fixed/40 text-on-tertiary-fixed'
                            : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          {isDone ? 'check_circle' : 'videocam'}
                        </span>
                        {isDone ? 'Video Confirmed' : action.primary_cta}
                      </button>
                    )}

                    {isWarning ? (
                      <button
                        type="button"
                        onClick={() => setArchitectModalOpen(true)}
                        className="px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md font-medium hover:bg-surface-container-highest transition-colors"
                      >
                        {action.secondary_cta}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => navigate('/constructiontimeline')}
                        className="px-3 py-1.5 rounded-lg text-secondary font-label-md text-label-md font-bold hover:underline"
                      >
                        {action.secondary_cta}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ask Architect Modal */}
      {architectModalOpen && (
        <div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <form
            onSubmit={handleSendArchitectNote}
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Ask Lead Architect (Sarah Lin)
              </h3>
              <button
                type="button"
                onClick={() => setArchitectModalOpen(false)}
                className="text-on-surface-variant"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <textarea
              rows={3}
              value={architectNote}
              onChange={(e) => setArchitectNote(e.target.value)}
              placeholder="Ask about sanitary fittings finish, lead time, or alternatives..."
              className="w-full rounded-xl bg-surface-container-low p-3 font-body-md text-body-md text-on-surface focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setArchitectModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-surface-container text-on-surface font-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submittingNote}
                className="px-4 py-2 rounded-xl bg-primary text-on-primary font-label-md"
              >
                {submittingNote ? 'Sending...' : 'Send Note'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast */}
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
