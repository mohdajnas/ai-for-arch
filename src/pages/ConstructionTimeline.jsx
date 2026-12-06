import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageError, PageLoading } from '../components/PageState';
import { useApiQuery } from '../hooks/useApiQuery';
import { api } from '../lib/api';

export default function ConstructionTimeline() {
  const { data, loading, error, reload } = useApiQuery(() => api.getTimeline(), []);
  const [activeTab, setActiveTab] = useState('milestones');
  const [openMedia, setOpenMedia] = useState({});

  if (loading) return <PageLoading />;
  if (error) return <PageError error={error} onRetry={reload} />;

  const { project, stages, variances } = data;
  // Timeline displays Phases 1-8 starting from Excavation/Foundation (skipping stage-1 Planning or showing stages 2..9)
  const timelineStages = stages.filter((s) => s.stage_number >= 2);
  const ganttStages = stages
    .filter((s) => s.gantt_label)
    .sort((a, b) => (a.gantt_order ?? 0) - (b.gantt_order ?? 0));

  const toggleMedia = (stageId) => {
    setOpenMedia((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 bg-surface px-gutter">
      <div className="flex flex-col w-full pb-6 space-y-4">
        {/* View Switcher Tabs */}
        <div className="flex items-center justify-between bg-surface-container-high p-1 rounded-xl shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab('milestones')}
            className={`flex-1 py-2 px-3 rounded-lg text-center transition-all duration-200 ${
              activeTab === 'milestones'
                ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="font-label-lg text-label-lg flex items-center justify-center gap-1.5">
              <span
                className={`material-symbols-outlined text-[18px] ${
                  activeTab === 'milestones' ? 'text-secondary' : ''
                }`}
              >
                view_timeline
              </span>
              Milestones
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('gantt')}
            className={`flex-1 py-2 px-3 rounded-lg text-center transition-all duration-200 ${
              activeTab === 'gantt'
                ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="font-label-lg text-label-lg flex items-center justify-center gap-1.5">
              <span
                className={`material-symbols-outlined text-[18px] ${
                  activeTab === 'gantt' ? 'text-secondary' : ''
                }`}
              >
                bar_chart
              </span>
              Gantt View
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('delays')}
            className={`flex-1 py-2 px-3 rounded-lg text-center transition-all duration-200 ${
              activeTab === 'delays'
                ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="font-label-lg text-label-lg flex items-center justify-center gap-1.5">
              <span
                className={`material-symbols-outlined text-[18px] ${
                  activeTab === 'delays' ? 'text-secondary' : ''
                }`}
              >
                history_toggle_off
              </span>
              Delays / Log
            </span>
          </button>
        </div>

        {/* Summary Progress Card */}
        <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm space-y-4 relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-label-caps font-label-caps bg-secondary-container text-on-secondary-container">
                  Stage {project.current_phase_number} of {project.total_phases} active
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-label-caps font-label-caps bg-tertiary-fixed text-on-tertiary-fixed">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed" />
                  {project.schedule_status}
                </span>
              </div>
              <h2 className="text-headline-md font-headline-md text-on-surface tracking-tight">
                Milestone Trajectory
              </h2>
            </div>
            <div className="text-right">
              <span className="text-display-numeral-mobile font-display-numeral-mobile text-secondary leading-none">
                {project.days_remaining}
              </span>
              <span className="block text-label-md font-label-md text-on-surface-variant">
                Days to Keys
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-label-md font-label-md">
              <span className="text-on-surface-variant">Overall Build Completion</span>
              <span className="font-semibold text-on-surface">
                {project.timeline_completion_percent}%
              </span>
            </div>
            <div className="w-full h-2.5 bg-surface-container-high rounded-full overflow-hidden flex">
              <div
                className="bg-secondary h-full rounded-full transition-all duration-700"
                style={{ width: `${project.timeline_completion_percent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 text-body-sm font-body-sm text-on-surface-variant">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-secondary">
                event_available
              </span>
              <span>
                Target Handover:{' '}
                <strong className="text-on-surface font-semibold">{project.handover_target}</strong>
              </span>
            </div>
            <span className="text-on-tertiary-container font-semibold">
              {project.variance_days}d Variance
            </span>
          </div>
        </section>

        {/* MILESTONES TAB */}
        {activeTab === 'milestones' && (
          <div className="relative pl-6 space-y-6">
            <div className="absolute left-2.5 top-3 bottom-6 w-0.5 bg-surface-container-highest rounded-full" />

            {timelineStages.map((stage, idx) => {
              const displayPhase = `Phase 0${idx + 1}`;
              const isMediaOpen = Boolean(openMedia[stage.id]);
              const isFinale = stage.stage_number === 9;

              if (stage.status === 'active') {
                return (
                  <div key={stage.id} className="relative flex items-start group">
                    <div className="absolute -left-6 top-1.5 w-5 h-5 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm">
                      <span className="relative flex h-3.5 w-3.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-secondary" />
                      </span>
                    </div>
                    <div className="w-full bg-surface-container-lowest rounded-xl p-5 shadow-md ml-2 space-y-3.5 ring-2 ring-secondary/20">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-caps font-label-caps bg-secondary text-on-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-on-secondary animate-pulse" />
                          {stage.timeline_badge}
                        </span>
                        <span className="font-label-md text-label-md font-bold text-secondary">
                          {stage.progress_percent}% Progress
                        </span>
                      </div>
                      <div>
                        <h3 className="text-headline-md font-headline-md text-on-surface leading-tight">
                          {stage.timeline_title}
                        </h3>
                        <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                          {stage.timeline_description}
                        </p>
                      </div>
                      <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className="bg-secondary h-full rounded-full transition-all duration-500"
                          style={{ width: `${stage.progress_percent}%` }}
                        />
                      </div>
                      {stage.current_focus && (
                        <div className="bg-surface-container-low p-3 rounded-lg space-y-1.5">
                          <p className="text-body-sm font-body-sm text-on-surface">
                            <strong className="font-semibold text-secondary">Current Focus:</strong>{' '}
                            {stage.current_focus}
                          </p>
                          {stage.lead_note && (
                            <div className="flex items-center gap-2 text-label-md font-label-md text-on-surface-variant pt-1">
                              <span className="material-symbols-outlined text-[16px] text-secondary">
                                verified_user
                              </span>
                              <span>{stage.lead_note}</span>
                            </div>
                          )}
                        </div>
                      )}
                      <div className="pt-1 flex items-center justify-between">
                        <Link
                          to="/dailyupdatesfeed"
                          className="inline-flex items-center gap-1 text-label-lg font-label-lg text-secondary hover:underline"
                        >
                          View Daily Logs
                          <span className="material-symbols-outlined text-[18px]">
                            arrow_forward
                          </span>
                        </Link>
                        {stage.media.length > 0 && (
                          <button
                            type="button"
                            onClick={() => toggleMedia(stage.id)}
                            className="text-label-md font-label-md text-on-surface-variant hover:text-on-surface flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-[16px]">
                              visibility
                            </span>
                            {stage.media_summary_label || 'Site Shot'}
                          </button>
                        )}
                      </div>
                      {isMediaOpen && stage.media.length > 0 && (
                        <div className="pt-2 space-y-2">
                          {stage.media.map((m) => (
                            <img
                              key={m.id}
                              className="w-full h-36 object-cover rounded-lg shadow-sm"
                              alt={m.alt_text}
                              src={m.image_url}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              }

              if (stage.status === 'completed') {
                return (
                  <div key={stage.id} className="relative flex items-start group">
                    <div className="absolute -left-6 top-1.5 w-5 h-5 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-xs">
                      <span className="w-3.5 h-3.5 rounded-full bg-secondary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[10px] text-on-secondary">
                          check
                        </span>
                      </span>
                    </div>
                    <div className="w-full bg-surface-container-lowest rounded-xl p-4 shadow-sm ml-2 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-label-caps font-label-caps uppercase tracking-wider text-secondary">
                          {displayPhase}
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-label-caps font-label-caps bg-secondary-container text-on-secondary-container">
                          {stage.timeline_badge}
                        </span>
                      </div>
                      <h3 className="text-headline-sm font-headline-sm text-on-surface">
                        {stage.timeline_title}
                      </h3>
                      <p className="text-body-md font-body-md text-on-surface-variant">
                        {stage.timeline_description}
                      </p>
                      <div className="flex items-center justify-between pt-2 text-body-sm font-body-sm">
                        <span className="text-on-surface-variant">{stage.completed_date}</span>
                        {stage.media.length > 0 && (
                          <button
                            type="button"
                            onClick={() => toggleMedia(stage.id)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-low text-secondary text-label-md font-label-md active:scale-95 transition-transform"
                          >
                            <span className="material-symbols-outlined text-[16px]">
                              {stage.media_summary_label?.includes('drone')
                                ? 'videocam'
                                : 'photo_library'}
                            </span>
                            {stage.media_summary_label}
                          </button>
                        )}
                      </div>
                      {isMediaOpen && stage.media.length > 0 && (
                        <div
                          className={`pt-3 grid gap-2 ${
                            stage.media.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                          }`}
                        >
                          {stage.media.map((m) => (
                            <img
                              key={m.id}
                              className="w-full h-24 object-cover rounded-lg"
                              alt={m.alt_text}
                              src={m.image_url}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              }

              // Upcoming / Finale
              return (
                <div
                  key={stage.id}
                  className={`relative flex items-start group ${
                    isFinale ? '' : stage.stage_number >= 7 ? 'opacity-80' : 'opacity-90'
                  }`}
                >
                  <div className="absolute -left-6 top-2 w-5 h-5 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-xs">
                    {isFinale ? (
                      <span className="w-3.5 h-3.5 rounded-full bg-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[10px] text-on-primary">
                          key
                        </span>
                      </span>
                    ) : (
                      <span className="w-3 h-3 rounded-full bg-outline-variant" />
                    )}
                  </div>
                  <div className="w-full bg-surface-container-lowest rounded-xl p-4 shadow-xs ml-2 space-y-2">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-label-caps font-label-caps uppercase tracking-wider ${
                          isFinale ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        {isFinale ? 'Grand Finale' : displayPhase}
                      </span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-label-caps font-label-caps ${
                          isFinale
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container-high text-on-surface-variant'
                        }`}
                      >
                        {stage.timeline_badge}
                      </span>
                    </div>
                    <h3 className="text-headline-sm font-headline-sm text-on-surface">
                      {stage.timeline_title}
                    </h3>
                    <p className="text-body-md font-body-md text-on-surface-variant">
                      {stage.timeline_description}
                    </p>
                    {stage.current_focus && (
                      <div className="flex items-center gap-1.5 text-body-sm font-body-sm text-secondary bg-surface-container-low p-2 rounded-lg">
                        <span className="material-symbols-outlined text-[16px]">inventory_2</span>
                        <span>{stage.current_focus}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* GANTT VIEW TAB */}
        {activeTab === 'gantt' && (
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Linear Workstream
              </h3>
              <span className="text-label-caps font-label-caps text-on-surface-variant">
                Q1 – Q4 2026
              </span>
            </div>
            <div className="space-y-3 pt-1">
              {ganttStages.map((stage) => {
                const pct = stage.gantt_progress ?? stage.progress_percent;
                const isActive = stage.status === 'active';
                return (
                  <div key={stage.id}>
                    <div className="flex justify-between text-body-sm font-body-sm text-on-surface mb-1">
                      <span className={isActive ? 'font-semibold text-on-surface' : ''}>
                        {stage.gantt_label}
                      </span>
                      <span
                        className={
                          isActive
                            ? 'text-secondary font-bold'
                            : pct > 0
                              ? 'text-secondary font-semibold'
                              : 'text-on-surface-variant'
                        }
                      >
                        {pct}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          pct > 0 ? 'bg-secondary' : 'bg-secondary/20'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* DELAYS / LOG TAB */}
        {activeTab === 'delays' && (
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Site Variance &amp; Logs
              </h3>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-label-caps font-label-caps bg-tertiary-fixed text-on-tertiary-fixed">
                Clean Variance
              </span>
            </div>
            <div className="space-y-3">
              {variances.map((v) => (
                <div key={v.id} className="p-3 rounded-lg bg-surface-container-low space-y-1">
                  <div className="flex items-center justify-between text-label-md font-label-md">
                    <span className="text-secondary font-semibold">
                      {v.title} • {v.event_date}
                    </span>
                    <span className="text-on-surface-variant">{v.status}</span>
                  </div>
                  <p className="text-body-sm font-body-sm text-on-surface-variant">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
