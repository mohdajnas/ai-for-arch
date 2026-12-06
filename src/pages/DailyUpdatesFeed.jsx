import React, { useState } from 'react';
import { PageError, PageLoading } from '../components/PageState';
import { useApiQuery } from '../hooks/useApiQuery';
import { api } from '../lib/api';

const FILTERS = [
  { key: 'all', label: 'All Logs' },
  { key: 'work_completed', label: 'Work Completed' },
  { key: 'planned_ahead', label: 'Planned Ahead' },
  { key: 'site_issues', label: 'Site Issues', dotClass: 'bg-error' },
  { key: 'inspector_signoff', label: 'Inspector Sign-offs', dotClass: 'bg-tertiary-fixed-dim' },
];

export default function DailyUpdatesFeed() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { data, setData, loading, error, reload } = useApiQuery(
    () => api.getDailyUpdates(activeFilter),
    [activeFilter]
  );
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  if (loading && !data) return <PageLoading />;
  if (error) return <PageError error={error} onRetry={reload} />;

  const { project, logs, notes } = data;

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    setSubmitting(true);
    try {
      const res = await api.createFieldNote({
        authorName: `${project.owner_name} (Homeowner)`,
        recipient: 'David Vance • Lead PM',
        context: 'Daily Site Log Question',
        message: noteText.trim(),
      });
      setData((prev) => ({
        ...prev,
        notes: [res.note, ...(prev.notes || [])],
      }));
      setNoteText('');
      setNoteModalOpen(false);
      showToast('Field note saved to Cloudflare D1.');
    } catch (err) {
      showToast(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadLogs = () => {
    const blob = new Blob([JSON.stringify({ project: project.name, logs, notes }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.ref_code}-daily-logs.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Daily logs exported.');
  };

  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 bg-surface px-gutter">
      <div className="flex flex-col w-full pb-6 space-y-4">
        {/* Date Selector & Subhead Controls */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-space-xs bg-surface-container-low px-3 py-1.5 rounded-full shadow-sm">
            <span className="material-symbols-outlined text-[18px] text-secondary">
              calendar_today
            </span>
            <span className="font-label-md text-label-md text-on-surface">
              {project.today_label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
          </div>
          <div className="flex items-center gap-space-xs">
            <button
              type="button"
              onClick={reload}
              aria-label="Refresh daily logs"
              className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface shadow-sm active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[20px]">date_range</span>
            </button>
            <div className="px-2.5 h-9 rounded-full bg-surface-container-lowest flex items-center gap-1.5 text-on-surface shadow-sm">
              <span className="material-symbols-outlined text-[18px] text-secondary">
                {project.weather_icon}
              </span>
              <span className="font-label-md text-label-md">{project.weather_temp_c}°C</span>
            </div>
          </div>
        </div>

        {/* Interactive Quick Filters */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-gutter px-gutter"
          style={{ scrollbarWidth: 'none' }}
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                className={`flex-shrink-0 px-3.5 py-1.5 rounded-full font-label-md text-label-md transition-all flex items-center gap-1 ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                {f.dotClass && <span className={`w-1.5 h-1.5 rounded-full ${f.dotClass}`} />}
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>

        {logs.length === 0 && (
          <div className="bg-surface-container-lowest rounded-xl p-6 text-center shadow-sm">
            <p className="font-body-md text-body-md text-on-surface-variant">
              No daily logs recorded for this filter.
            </p>
          </div>
        )}

        {/* Daily Log Cards */}
        {logs.map((log, idx) => {
          const isInProgress = log.status === 'in_progress';
          const isFirst = idx === 0 && isInProgress;

          return (
            <article
              key={log.id}
              className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-3 transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {isInProgress ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-caps text-label-caps tracking-wider uppercase">
                      <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                      {log.status_badge}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-tertiary-container font-label-caps text-label-caps tracking-wider uppercase font-semibold">
                      <span className="material-symbols-outlined text-[14px] text-on-tertiary-container">
                        {log.log_number === 141 ? 'check_circle' : 'check'}
                      </span>
                      {log.status_badge}
                    </span>
                  )}
                  <span className="font-label-md text-label-md text-on-surface-variant truncate">
                    {log.log_date_label}
                  </span>
                </div>
                {isFirst ? (
                  <button
                    type="button"
                    onClick={() => setNoteModalOpen(true)}
                    aria-label="Add field note"
                    className="text-on-surface-variant hover:text-on-surface p-1 rounded-full active:bg-surface-container-low"
                  >
                    <span className="material-symbols-outlined text-[18px]">more_vert</span>
                  </button>
                ) : (
                  <span className="font-label-caps text-label-caps text-outline uppercase font-semibold">
                    {log.log_number === 141 ? 'Verified' : log.lead_inspector_label}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <p className="font-label-caps text-label-caps uppercase tracking-wider text-secondary">
                  {log.stage_label}
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface leading-snug">
                  {log.headline}
                </h2>
                {log.summary && (
                  <p className="font-body-md text-body-md text-on-surface-variant">{log.summary}</p>
                )}
              </div>

              {log.completedTasks?.length > 0 && (
                <div className="bg-surface-container-low rounded-lg p-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-secondary">
                    <span className="material-symbols-outlined text-[18px]">task_alt</span>
                    <span className="font-label-lg text-label-lg font-semibold text-on-surface">
                      Completed Today
                    </span>
                  </div>
                  <ul className="space-y-1.5 pl-1">
                    {log.completedTasks.map((task) => (
                      <li key={task.id} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                        <span className="font-body-md text-body-md text-on-surface">
                          {task.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {log.plannedTasks?.length > 0 && (
                <div className="bg-surface-container-low rounded-lg p-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-secondary">
                    <span className="material-symbols-outlined text-[18px]">event_upcoming</span>
                    <span className="font-label-lg text-label-lg font-semibold text-on-surface">
                      Planned for Tomorrow
                    </span>
                  </div>
                  <ul className="space-y-1.5 pl-1">
                    {log.plannedTasks.map((task) => (
                      <li key={task.id} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-outline mt-1.5 flex-shrink-0" />
                        <span className="font-body-md text-body-md text-on-surface-variant">
                          {task.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {log.photos?.length > 0 && (
                <div className="space-y-1.5">
                  {isFirst && (
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md text-on-surface-variant">
                        Site Documentation ({log.photos.length} captures)
                      </span>
                      <span className="font-label-caps text-label-caps text-secondary uppercase font-semibold">
                        Verified High-Res
                      </span>
                    </div>
                  )}
                  <div
                    className={`grid gap-2 ${
                      log.photos.length === 3 ? 'grid-cols-3' : 'grid-cols-2 pt-1'
                    }`}
                  >
                    {log.photos.map((photo) => (
                      <div
                        key={photo.id}
                        className={`relative group rounded-lg overflow-hidden bg-surface-container shadow-sm ${
                          photo.aspect === 'video' ? 'aspect-video' : 'aspect-square'
                        }`}
                      >
                        <img
                          className="w-full h-full object-cover"
                          alt={photo.alt_text}
                          src={photo.image_url}
                        />
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-on-surface/70 text-on-primary font-label-caps text-label-caps backdrop-blur-sm">
                          {photo.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {log.crew_summary && log.crew_count_badge && (
                <div className="pt-1 flex flex-col gap-2">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-container-low text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary">
                      groups
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-label-md text-label-md font-semibold truncate">
                        Active On Site Today
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {log.crew_summary}
                      </p>
                    </div>
                    <span className="font-label-caps text-label-caps text-on-tertiary-container bg-tertiary-container/10 px-2 py-0.5 rounded-full font-bold">
                      {log.crew_count_badge}
                    </span>
                  </div>

                  {log.pm_note && (
                    <div className="flex items-start gap-2.5 p-3 rounded-lg bg-surface-container-high/60">
                      <div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-md text-label-md font-bold flex-shrink-0">
                        {log.pm_initials}
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-label-md text-label-md font-semibold text-on-surface">
                            {log.pm_name}
                          </span>
                          <span className="font-label-caps text-label-caps uppercase text-secondary">
                            {log.pm_role}
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface">{log.pm_note}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {!log.crew_count_badge && log.inspection_passed === 1 && log.log_number === 141 && (
                <div className="flex items-center justify-between text-on-surface-variant pt-1 text-body-sm font-body-sm">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      engineering
                    </span>
                    {log.lead_inspector_label}
                  </span>
                  <span className="text-secondary font-label-md text-label-md">
                    Inspection Passed ✓
                  </span>
                </div>
              )}

              {log.log_number === 140 && (
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      {log.crew_summary}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNoteModalOpen(true)}
                    className="font-label-md text-label-md text-secondary hover:underline flex items-center gap-0.5"
                  >
                    Add Question
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </button>
                </div>
              )}
            </article>
          );
        })}

        {/* Homeowner Field Notes saved in D1 */}
        {notes?.length > 0 && (
          <section className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-label-caps uppercase text-secondary">
                Recent Notes &amp; Questions (D1)
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {notes.length} logged
              </span>
            </div>
            {notes.slice(0, 3).map((note) => (
              <div key={note.id} className="p-2.5 rounded-lg bg-surface-container-low space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md font-semibold text-on-surface">
                    {note.author_name}
                  </span>
                  <span className="font-label-caps text-label-caps text-outline">
                    {note.context}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{note.message}</p>
              </div>
            ))}
          </section>
        )}

        {/* Footer Micro-Interaction: Add Field Note / Quick Question */}
        <div className="pt-2 flex gap-2">
          <button
            type="button"
            onClick={() => setNoteModalOpen(true)}
            className="flex-1 h-11 bg-primary text-on-primary rounded-xl font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
          >
            <span className="material-symbols-outlined text-[20px]">add_comment</span>
            Add Note / Question
          </button>
          <button
            type="button"
            onClick={handleDownloadLogs}
            aria-label="Download daily log report"
            className="h-11 w-11 bg-surface-container-lowest text-on-surface rounded-xl flex items-center justify-center shadow-sm active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[20px]">download</span>
          </button>
        </div>
      </div>

      {/* Add Note Modal */}
      {noteModalOpen && (
        <div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <form
            onSubmit={handleAddNote}
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Add Site Note or Question
              </h3>
              <button
                type="button"
                onClick={() => setNoteModalOpen(false)}
                className="text-on-surface-variant"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <textarea
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Ask David Vance or log a site observation..."
              className="w-full rounded-xl bg-surface-container-low p-3 font-body-md text-body-md text-on-surface focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setNoteModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-surface-container text-on-surface font-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 rounded-xl bg-primary text-on-primary font-label-md"
              >
                {submitting ? 'Saving...' : 'Save Note'}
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
