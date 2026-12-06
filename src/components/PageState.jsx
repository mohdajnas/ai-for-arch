import React from 'react';

export function PageLoading({ label = 'Syncing with Cloudflare D1...' }) {
  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 bg-surface px-gutter">
      <div className="flex flex-col w-full gap-4 py-6">
        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm animate-pulse space-y-3">
          <div className="h-4 w-32 bg-surface-container-high rounded-full" />
          <div className="h-7 w-56 bg-surface-container-high rounded-lg" />
          <div className="h-3 w-full bg-surface-container rounded-full" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="h-28 bg-surface-container-lowest rounded-2xl shadow-sm animate-pulse" />
          <div className="h-28 bg-surface-container-lowest rounded-2xl shadow-sm animate-pulse" />
        </div>
        <p className="text-center font-label-md text-label-md text-on-surface-variant">{label}</p>
      </div>
    </main>
  );
}

export function PageError({ error, onRetry }) {
  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 bg-surface px-gutter">
      <div className="bg-error-container/50 rounded-2xl p-5 mt-6 space-y-3">
        <div className="flex items-center gap-2 text-on-error-container">
          <span className="material-symbols-outlined text-[20px]">cloud_off</span>
          <h2 className="font-headline-sm text-headline-sm">Database Connection Issue</h2>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant">{error}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="px-4 py-2 rounded-xl bg-primary text-on-primary font-label-md text-label-md"
          >
            Retry Sync
          </button>
        )}
      </div>
    </main>
  );
}
