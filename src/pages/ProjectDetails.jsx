import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageError, PageLoading } from '../components/PageState';
import { useApiQuery } from '../hooks/useApiQuery';
import { api } from '../lib/api';

export default function ProjectDetails() {
  const navigate = useNavigate();
  const { data, loading, error, reload } = useApiQuery(() => api.getProject(), []);
  const [expandedStages, setExpandedStages] = useState({ 'stage-5': true });
  const [chatRecipient, setChatRecipient] = useState(null);
  const [chatMessage, setChatMessage] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  if (loading) return <PageLoading />;
  if (error) return <PageError error={error} onRetry={reload} />;

  const { project, team, stages, permits } = data;
  // ProjectDetails highlights the 8 core milestone phases (merging stage 8/9 or showing first 8)
  const displayStages = stages.slice(0, 8);
  const completedCount = displayStages.filter((s) => s.status === 'completed').length;

  const toggleStage = (id) => {
    setExpandedStages((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!chatMessage.trim() || !chatRecipient) return;
    try {
      await api.createFieldNote({
        authorName: `${project.owner_name} (Homeowner)`,
        recipient: chatRecipient.name,
        context: `Project Team Chat • ${chatRecipient.role}`,
        message: chatMessage.trim(),
      });
      showToast(`Message sent to ${chatRecipient.name} (saved in D1).`);
      setChatMessage('');
      setChatRecipient(null);
    } catch (err) {
      showToast(err.message);
    }
  };

  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 bg-surface px-gutter">
      <div className="flex flex-col w-full pb-8 space-y-5">
        {/* Page Header Sub-strip */}
        <div className="flex flex-col space-y-1">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
              Active Build Site
            </span>
            <span className="font-label-caps text-label-caps text-outline uppercase tracking-wider">
              REF: {project.ref_code}
            </span>
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
              {project.name}
            </h2>
            <span className="font-label-md text-label-md text-secondary font-semibold">
              {project.property_type}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-secondary">location_on</span>
            {project.location}
          </p>
        </div>

        {/* Hero Architectural Visual Preview */}
        <div className="relative w-full h-44 rounded-xl overflow-hidden shadow-sm">
          <div
            className="bg-cover bg-center w-full h-full"
            style={{ backgroundImage: `url('${project.hero_image_url}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent flex flex-col justify-end p-4">
            <div className="flex items-center justify-between text-on-primary">
              <div>
                <span className="font-label-caps text-label-caps tracking-widest text-secondary-fixed opacity-90 uppercase">
                  Architectural Style
                </span>
                <p className="font-headline-sm text-headline-sm font-semibold">
                  {project.architectural_style}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/siteprogressgallery')}
                className="flex items-center gap-1 bg-surface-container-lowest/20 backdrop-blur-md px-3 py-1.5 rounded-full text-on-primary font-label-md text-label-md hover:bg-surface-container-lowest/30 transition-all active:scale-95"
              >
                <span className="material-symbols-outlined text-[16px]">view_in_ar</span>
                <span>BIM Model</span>
              </button>
            </div>
          </div>
        </div>

        {/* Section 1: Project Specifications Card */}
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col space-y-4">
          <div className="flex items-center justify-between pb-2 border-none">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[18px]">architecture</span>
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Core Specifications
              </h3>
            </div>
            <span className="font-label-caps text-label-caps bg-surface-container px-2 py-0.5 rounded text-on-surface-variant font-semibold">
              Verified Spec
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-surface-container-low rounded-lg p-3 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-on-surface-variant mb-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  square_foot
                </span>
                <span className="font-label-caps text-label-caps uppercase">Built-up Area</span>
              </div>
              <p className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                {project.built_up_area_sqft.toLocaleString('en-US')}{' '}
                <span className="font-body-sm text-body-sm font-normal text-on-surface-variant">
                  sq.ft
                </span>
              </p>
              <span className="font-body-sm text-body-sm text-outline mt-0.5">
                G+1 Contemporary
              </span>
            </div>
            <div className="bg-surface-container-low rounded-lg p-3 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-on-surface-variant mb-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">pool</span>
                <span className="font-label-caps text-label-caps uppercase">Key Amenities</span>
              </div>
              <p className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                {project.amenities_primary}
              </p>
              <span className="font-body-sm text-body-sm text-outline mt-0.5">
                {project.amenities_secondary}
              </span>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <div className="flex items-center justify-between py-1">
              <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-outline">bed</span>
                Layout Configuration
              </span>
              <span className="font-label-md text-label-md text-on-surface text-right font-medium">
                {project.layout_config}
              </span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-outline">
                  calendar_today
                </span>
                Commencement Date
              </span>
              <span className="font-label-md text-label-md text-on-surface font-medium">
                {project.commencement_date}
              </span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-secondary">flag</span>
                Handover Target
              </span>
              <div className="text-right">
                <span className="font-label-md text-label-md text-on-surface font-semibold block">
                  {project.handover_target}
                </span>
                <span className="font-label-caps text-label-caps text-secondary font-bold">
                  {project.days_remaining} days remaining
                </span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container rounded-lg p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-secondary">
                timelapse
              </span>
              <div className="flex flex-col">
                <span className="font-label-md text-label-md text-on-surface font-semibold">
                  {project.schedule_headline}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {project.schedule_subline}
                </span>
              </div>
            </div>
            <span className="font-label-caps text-label-caps font-bold px-2 py-1 rounded bg-secondary text-on-secondary">
              PACED
            </span>
          </div>
        </div>

        {/* Section 2: Key Contacts / Project Team */}
        <div className="flex flex-col space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[18px]">badge</span>
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Key Project Team
              </h3>
            </div>
            <span className="font-body-sm text-body-sm text-secondary font-semibold">
              {team.length} Leads
            </span>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1 pt-0.5 no-scrollbar -mx-gutter px-gutter">
            {team.map((member) => (
              <div
                key={member.id}
                className="flex-shrink-0 w-64 bg-surface-container-lowest p-3.5 rounded-xl shadow-sm flex flex-col justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt={member.name}
                      src={member.avatar_url}
                    />
                    {member.is_online === 1 && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-tertiary-fixed-dim ring-2 ring-surface-container-lowest" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-label-lg text-label-lg text-on-surface font-semibold truncate">
                      {member.name}
                    </h4>
                    <p className="font-body-sm text-body-sm text-secondary truncate">
                      {member.role}
                    </p>
                    <span className="font-label-caps text-label-caps text-outline block mt-0.5">
                      {member.company}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 pt-2.5">
                  <a
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md"
                    href={`tel:${member.phone}`}
                  >
                    <span className="material-symbols-outlined text-[16px]">call</span>
                    Call
                  </a>
                  <button
                    type="button"
                    onClick={() => setChatRecipient(member)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-colors font-label-md text-label-md ${
                      member.is_primary_lead
                        ? 'bg-primary text-on-primary hover:opacity-90'
                        : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">chat</span>
                    Chat
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Overall Project Progress */}
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <span className="material-symbols-outlined text-[18px]">donut_large</span>
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Overall Progress
                </h3>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                {completedCount} of {displayStages.length} construction stages completed
              </p>
            </div>
            <div className="text-right">
              <span className="font-display-numeral-mobile text-display-numeral-mobile font-bold text-on-surface leading-none">
                {project.progress_percent}%
              </span>
              <span className="font-label-caps text-label-caps text-secondary font-bold block mt-0.5">
                ON SCHEDULE
              </span>
            </div>
          </div>

          <div className="w-full bg-surface-container rounded-full h-3 overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-secondary to-tertiary-fixed-dim transition-all duration-700 ease-out"
              style={{ width: `${project.progress_percent}%` }}
            />
          </div>

          <div className="space-y-2 pt-1">
            {displayStages.map((stage) => {
              const isOpen = Boolean(expandedStages[stage.id]);
              const isActive = stage.status === 'active';
              const isCompleted = stage.status === 'completed';

              return (
                <div
                  key={stage.id}
                  className={`rounded-lg overflow-hidden transition-all duration-200 ${
                    isActive
                      ? 'bg-surface-container shadow-sm'
                      : 'bg-surface-container-low'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleStage(stage.id)}
                    className="w-full px-3 py-2.5 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isCompleted
                            ? 'bg-tertiary-container text-on-tertiary-container'
                            : isActive
                              ? 'bg-secondary-container text-on-secondary-container'
                              : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined ${
                            isCompleted ? 'text-[16px]' : 'text-[14px]'
                          } ${isActive ? 'animate-spin' : ''}`}
                        >
                          {stage.icon}
                        </span>
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`font-label-md text-label-md text-on-surface block truncate ${
                              isActive ? 'font-bold' : 'font-semibold'
                            }`}
                          >
                            {stage.title}
                          </span>
                          {isActive && (
                            <span className="font-label-caps text-label-caps bg-secondary text-on-secondary px-1.5 py-0.5 rounded font-bold">
                              CURRENT
                            </span>
                          )}
                        </div>
                        <span
                          className={`font-body-sm text-body-sm ${
                            isActive ? 'text-secondary font-medium' : 'text-on-surface-variant'
                          }`}
                        >
                          {stage.status_badge}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {isActive && (
                        <span className="font-label-md text-label-md font-bold text-secondary">
                          {stage.progress_percent}%
                        </span>
                      )}
                      <span
                        className={`material-symbols-outlined text-[18px] text-outline transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        expand_more
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-3 pb-3 pt-1 bg-surface-container-lowest/75">
                      {stage.progress_percent > 0 && stage.progress_percent < 100 && (
                        <div className="w-full bg-surface-container-high rounded-full h-1.5 my-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isActive ? 'bg-secondary' : 'bg-outline'
                            }`}
                            style={{ width: `${stage.progress_percent}%` }}
                          />
                        </div>
                      )}
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {stage.description}
                      </p>
                      {stage.subcontractor && (
                        <div className="flex items-center justify-between mt-2.5">
                          <span className="font-label-caps text-label-caps text-secondary font-semibold flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-[14px]">
                              assignment_turned_in
                            </span>
                            Subcontractor: {stage.subcontractor}
                          </span>
                          {isActive && (
                            <button
                              type="button"
                              onClick={() => navigate('/dailyupdatesfeed')}
                              className="font-label-caps text-label-caps text-on-surface underline"
                            >
                              View Logs
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 4: Permits & Approvals Status */}
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[18px]">verified_user</span>
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Permits &amp; Approvals
              </h3>
            </div>
            <span className="font-label-caps text-label-caps text-on-tertiary-container bg-tertiary-container/30 px-2 py-0.5 rounded font-bold">
              {permits.length}/{permits.length} Cleared
            </span>
          </div>

          <div className="space-y-2">
            {permits.map((permit) => {
              const isTertiary = permit.badge_tone === 'tertiary';
              return (
                <div
                  key={permit.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isTertiary
                          ? 'bg-tertiary-container text-on-tertiary-container'
                          : 'bg-secondary-container text-on-secondary-container'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[13px]">{permit.icon}</span>
                    </span>
                    <div className="min-w-0">
                      <span className="font-label-md text-label-md text-on-surface font-semibold block truncate">
                        {permit.title}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {permit.subtitle}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`font-label-caps text-label-caps px-2 py-0.5 rounded font-bold ${
                      isTertiary
                        ? 'bg-tertiary-container text-on-tertiary-container'
                        : 'bg-secondary-container text-on-secondary-container'
                    }`}
                  >
                    {permit.status}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => navigate('/documentsandvault')}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors mt-1"
          >
            <span className="material-symbols-outlined text-[18px]">folder_open</span>
            <span>Access Full Municipal Vault (14 PDFs)</span>
          </button>
        </div>
      </div>

      {/* Team Chat Modal */}
      {chatRecipient && (
        <div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <form
            onSubmit={handleSendChat}
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Message {chatRecipient.name}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {chatRecipient.role} • {chatRecipient.company}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setChatRecipient(null)}
                className="text-on-surface-variant"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <textarea
              rows={3}
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              placeholder={`Write a quick note for ${chatRecipient.name}...`}
              className="w-full rounded-xl bg-surface-container-low p-3 font-body-md text-body-md text-on-surface focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setChatRecipient(null)}
                className="px-4 py-2 rounded-xl bg-surface-container text-on-surface font-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary text-on-primary font-label-md"
              >
                Send Message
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
