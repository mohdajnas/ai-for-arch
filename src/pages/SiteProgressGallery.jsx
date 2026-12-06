import React, { useRef, useState } from 'react';
import { PageError, PageLoading } from '../components/PageState';
import { useApiQuery } from '../hooks/useApiQuery';
import { api } from '../lib/api';

const CATEGORIES = [
  { label: 'All', count: 142 },
  { label: 'Foundation', count: 18 },
  { label: 'Structure', count: 32 },
  { label: 'Electrical', count: 24 },
  { label: 'Plumbing', count: 16 },
  { label: 'Flooring', count: 12 },
  { label: 'Interior', count: 28 },
  { label: 'Exterior', count: 12 },
  { label: 'Drone 360', icon: '360' },
];

export default function SiteProgressGallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { data, setData, loading, error, reload } = useApiQuery(
    () => api.getGallery(selectedCategory),
    [selectedCategory]
  );
  const [sliderPos, setSliderPos] = useState(50);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [zoneTopic, setZoneTopic] = useState('');
  const [requestNotes, setRequestNotes] = useState('');
  const [toast, setToast] = useState(null);
  const sliderRef = useRef(null);
  const draggingRef = useRef(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  if (loading && !data) return <PageLoading />;
  if (error) return <PageError error={error} onRetry={reload} />;

  const { project, comparison, items } = data;

  const updateSliderFromClientX = (clientX) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(Math.round(pct));
  };

  const handleLike = async (mediaId) => {
    try {
      const res = await api.likeMedia(mediaId);
      setData((prev) => ({
        ...prev,
        items: prev.items.map((item) => (item.id === mediaId ? res.item : item)),
      }));
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    if (!zoneTopic.trim()) return;
    try {
      await api.requestPhoto(zoneTopic.trim(), requestNotes.trim());
      setZoneTopic('');
      setRequestNotes('');
      setRequestModalOpen(false);
      showToast('Photo request logged for site engineer in D1.');
    } catch (err) {
      showToast(err.message);
    }
  };

  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 bg-surface px-gutter">
      <div className="flex flex-col w-full pb-6 space-y-space-lg">
        {/* Top Progress Bar & Status Metric Header */}
        <div className="flex flex-col bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-space-xs">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-caps text-label-caps">
                ARCHITECTURAL RECORD
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="font-label-md text-label-md text-secondary font-semibold">
                142 Media Items
              </span>
            </div>
            <div className="flex items-center space-x-1 text-on-surface-variant font-label-md text-label-md">
              <span className="material-symbols-outlined text-[16px] text-secondary">
                cloud_done
              </span>
              <span>{project.sync_status_label}</span>
            </div>
          </div>
          <div className="mt-space-sm flex items-center justify-between">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight">
                Media &amp; Progress Vault
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                High-fidelity site captures, milestones &amp; spec validation
              </p>
            </div>
            <button
              type="button"
              onClick={reload}
              className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">calendar_month</span>
            </button>
          </div>
        </div>

        {/* 1. FILTER PILLS */}
        <div className="w-full -mx-gutter px-gutter overflow-x-auto no-scrollbar py-1">
          <div className="flex items-center space-x-2 min-w-max">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.label;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setSelectedCategory(cat.label)}
                  className={`px-3.5 py-1.5 rounded-full font-label-md text-label-md shadow-sm flex items-center space-x-1.5 transition-all ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {cat.icon && (
                    <span
                      className={`material-symbols-outlined text-[16px] ${
                        isActive ? 'text-on-primary' : 'text-secondary'
                      }`}
                    >
                      {cat.icon}
                    </span>
                  )}
                  <span>{cat.label}</span>
                  {cat.count !== undefined && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                        isActive
                          ? 'bg-on-primary-fixed-variant text-on-primary font-bold'
                          : 'bg-surface-container text-on-surface-variant font-semibold'
                      }`}
                    >
                      {cat.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. FEATURED: BEFORE & AFTER COMPARISON INTERACTIVE CARD */}
        {comparison && (
          <div className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-md flex flex-col space-y-space-md">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded-full bg-secondary text-on-secondary font-label-caps text-label-caps uppercase">
                    {comparison.badge_primary}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-caps text-label-caps">
                    {comparison.badge_secondary}
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  {comparison.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSliderPos((prev) => (prev === 50 ? 80 : prev === 80 ? 20 : 50))}
                className="p-2 rounded-full bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                title="Toggle comparison split"
              >
                <span className="material-symbols-outlined text-[20px]">open_in_full</span>
              </button>
            </div>

            <div
              ref={sliderRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                updateSliderFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) updateSliderFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerLeave={() => {
                draggingRef.current = false;
              }}
              className="relative w-full h-72 rounded-xl overflow-hidden select-none touch-pan-y shadow-inner bg-surface-dim cursor-ew-resize"
            >
              <img
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                alt={comparison.after_alt}
                src={comparison.after_image_url}
              />
              <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-primary/80 backdrop-blur-md text-on-primary font-label-caps text-label-caps">
                {comparison.after_label}
              </div>

              <div
                className="absolute inset-0 h-full overflow-hidden pointer-events-none"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  className="absolute top-0 left-0 h-full max-w-none object-cover pointer-events-none"
                  alt={comparison.before_alt}
                  src={comparison.before_image_url}
                  style={{ width: '100vw', maxWidth: '480px' }}
                />
                <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-inverse-surface/85 backdrop-blur-md text-inverse-on-surface font-label-caps text-label-caps">
                  {comparison.before_label}
                </div>
              </div>

              <div
                className="absolute top-0 bottom-0 -translate-x-1/2 w-8 flex items-center justify-center z-20 pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="w-0.5 h-full bg-on-primary shadow-[0_0_8px_rgba(0,0,0,0.5)]" />
                <div className="absolute w-8 h-8 rounded-full bg-on-primary shadow-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[18px]">code</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center space-x-2 text-on-surface-variant font-body-sm text-body-sm">
                <span className="material-symbols-outlined text-[16px] text-secondary">swipe</span>
                <span>Drag slider to inspect structural evolution</span>
              </div>
              <span className="font-label-md text-label-md text-secondary">{sliderPos}% Split</span>
            </div>
          </div>
        )}

        {/* 3. MEDIA GRID */}
        <div className="flex flex-col space-y-space-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Inspection Log &amp; Stream
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps">
                Week 34
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="flex items-center space-x-1 text-on-surface-variant font-label-md text-label-md hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]">tune</span>
              <span>{selectedCategory === 'All' ? 'Filter' : 'Reset'}</span>
            </button>
          </div>

          {items.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-xl p-6 text-center shadow-sm">
              <p className="font-body-md text-body-md text-on-surface-variant">
                No media captures in {selectedCategory} yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm"
                >
                  <div className="relative w-full h-44 bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      alt={item.alt_text}
                      src={item.image_url}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
                    {item.media_type === 'video' ? (
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-primary/80 backdrop-blur-md text-on-primary font-label-caps text-label-caps flex items-center space-x-1">
                        <span className="material-symbols-outlined text-[12px] fill-current">
                          play_arrow
                        </span>
                        <span>{item.duration_label}</span>
                      </div>
                    ) : item.badge_tone === 'verified' ? (
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-tertiary-container/90 backdrop-blur-md text-tertiary-fixed font-label-caps text-label-caps flex items-center space-x-1">
                        <span className="material-symbols-outlined text-[12px]">verified</span>
                        <span>{item.badge_label}</span>
                      </div>
                    ) : (
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-on-surface font-label-caps text-label-caps flex items-center space-x-1">
                        <span className="material-symbols-outlined text-[12px]">photo_camera</span>
                        <span>{item.badge_label}</span>
                      </div>
                    )}
                    <div className="absolute bottom-2 left-2 right-2">
                      <span className="px-1.5 py-0.5 rounded bg-surface-container-lowest/90 backdrop-blur text-secondary font-label-caps text-[9px] uppercase">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 flex flex-col justify-between flex-1">
                    <div>
                      <h4 className="font-label-lg text-label-lg text-on-surface line-clamp-1 leading-snug">
                        {item.title}
                      </h4>
                      <div className="flex items-center justify-between mt-1 text-on-surface-variant font-body-sm text-[11px]">
                        <span>{item.capture_date}</span>
                        <span className="font-mono text-[10px]">{item.camera_meta}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-2 bg-surface-container-low/60 rounded px-2">
                      <span className="font-label-caps text-[10px] text-on-surface-variant">
                        {item.zone_label}
                      </span>
                      <div className="flex items-center space-x-2 text-on-surface-variant">
                        <button
                          type="button"
                          onClick={() => handleLike(item.id)}
                          className="hover:text-error transition-colors flex items-center space-x-0.5"
                        >
                          <span className="material-symbols-outlined text-[14px]">favorite</span>
                          <span className="text-[10px]">{item.likes_count}</span>
                        </button>
                        <span className="flex items-center space-x-0.5">
                          <span className="material-symbols-outlined text-[14px]">chat_bubble</span>
                          <span className="text-[10px]">{item.comments_count}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Floating Action Button */}
        <div className="sticky bottom-20 z-40 flex justify-center w-full px-gutter pointer-events-none">
          <button
            type="button"
            onClick={() => setRequestModalOpen(true)}
            className="pointer-events-auto px-5 py-3 rounded-full bg-primary text-on-primary shadow-xl hover:bg-on-primary-fixed-variant active:scale-95 transition-all flex items-center space-x-2.5"
          >
            <span className="material-symbols-outlined text-[20px] text-secondary-container">
              add_a_photo
            </span>
            <span className="font-label-lg text-label-lg tracking-tight">
              Request Specific Photo
            </span>
          </button>
        </div>
      </div>

      {/* Request Specific Photo Modal */}
      {requestModalOpen && (
        <div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <form
            onSubmit={handleSubmitRequest}
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Request Specific Site Capture
              </h3>
              <button
                type="button"
                onClick={() => setRequestModalOpen(false)}
                className="text-on-surface-variant"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <input
              type="text"
              value={zoneTopic}
              onChange={(e) => setZoneTopic(e.target.value)}
              placeholder="Room or zone (e.g. Master Ensuite Conduit Box)"
              className="w-full rounded-xl bg-surface-container-low p-3 font-body-md text-body-md text-on-surface focus:outline-none"
            />
            <textarea
              rows={2}
              value={requestNotes}
              onChange={(e) => setRequestNotes(e.target.value)}
              placeholder="Optional instructions for the site engineer..."
              className="w-full rounded-xl bg-surface-container-low p-3 font-body-md text-body-md text-on-surface focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRequestModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-surface-container text-on-surface font-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary text-on-primary font-label-md"
              >
                Submit Request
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
