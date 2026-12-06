import React, { useState } from 'react';
import { PageError, PageLoading } from '../components/PageState';
import { useApiQuery } from '../hooks/useApiQuery';
import { api } from '../lib/api';

export default function DocumentsAndVault() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFolderId, setSelectedFolderId] = useState('');
  const { data, loading, error, reload } = useApiQuery(
    () => api.getDocuments(searchQuery, selectedFolderId),
    [searchQuery, selectedFolderId]
  );
  const [toast, setToast] = useState(null);
  const [exporting, setExporting] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  if (loading && !data) return <PageLoading />;
  if (error) return <PageError error={error} onRetry={reload} />;

  const { project, folders, documents, metrics } = data;
  const displayedDocs =
    searchQuery || selectedFolderId ? documents : documents.filter((d) => d.is_recent === 1);

  const handleExportDossier = async () => {
    setExporting(true);
    try {
      await api.exportDossier();
      showToast('Verified D1 Dossier Manifest downloaded.');
    } catch (err) {
      showToast(err.message);
    } finally {
      setExporting(false);
    }
  };

  const handleViewDoc = (doc) => {
    if (doc.external_url) {
      window.open(doc.external_url, '_blank', 'noopener,noreferrer');
    } else {
      window.open(api.getDocumentDownloadUrl(doc.id), '_blank', 'noopener,noreferrer');
    }
    showToast(`Opened ${doc.title}`);
  };

  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 bg-surface px-gutter">
      <div className="flex flex-col w-full space-y-space-lg">
        {/* Search & Vault Status Banner */}
        <section className="flex flex-col space-y-space-sm">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input
              className="w-full h-12 pl-10 pr-10 rounded-xl bg-surface-container-lowest text-on-surface font-body-md placeholder:text-outline shadow-sm focus:outline-none focus:bg-surface-container-lowest transition-all"
              placeholder="Search 34 project documents..."
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {selectedFolderId && (
              <button
                type="button"
                onClick={() => setSelectedFolderId('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-secondary"
                title="Clear folder filter"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
            {!selectedFolderId && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-[18px] text-outline">tune</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between px-space-xs text-on-surface-variant">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="font-label-caps text-label-caps tracking-wider uppercase text-secondary">
                Verified Secure Ledger
              </span>
            </div>
            <span className="font-body-sm text-body-sm text-outline">Cloudflare D1</span>
          </div>
        </section>

        {/* 1. Quick Metrics Horizontal Ribbon */}
        <section className="flex flex-col space-y-space-xs">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
              Vault Index
            </span>
            <span className="font-body-sm text-body-sm text-secondary font-medium">
              Cloud Replica Active
            </span>
          </div>
          <div className="grid grid-cols-2 gap-space-sm">
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-secondary">
                <span className="material-symbols-outlined text-[20px]">folder_special</span>
                <span className="font-label-caps text-label-caps bg-surface-container px-2 py-0.5 rounded-full text-on-surface-variant">
                  Active
                </span>
              </div>
              <div className="mt-3">
                <span className="font-display-numeral-mobile text-display-numeral-mobile text-on-surface">
                  {metrics.totalFiles}
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Total Files
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-secondary">
                <span className="material-symbols-outlined text-[20px]">verified</span>
                <span className="font-label-caps text-label-caps bg-tertiary-fixed/30 text-on-tertiary-fixed-variant px-2 py-0.5 rounded-full">
                  Legal
                </span>
              </div>
              <div className="mt-3">
                <span className="font-display-numeral-mobile text-display-numeral-mobile text-on-surface">
                  {metrics.municipalSanctions}
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Municipal Sanctions
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-secondary">
                <span className="material-symbols-outlined text-[20px]">history_edu</span>
                <span className="font-label-caps text-label-caps bg-surface-container px-2 py-0.5 rounded-full text-on-surface-variant">
                  Signed
                </span>
              </div>
              <div className="mt-3">
                <span className="font-display-numeral-mobile text-display-numeral-mobile text-on-surface">
                  {metrics.signedContracts}
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Signed Contracts
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-secondary">
                <span className="material-symbols-outlined text-[20px]">architecture</span>
                <span className="font-label-caps text-label-caps bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full">
                  CAD/BIM
                </span>
              </div>
              <div className="mt-3">
                <span className="font-display-numeral-mobile text-display-numeral-mobile text-on-surface">
                  {metrics.asBuiltDrawings}
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  As-Built Drawings
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Folder Categories Grid */}
        <section className="flex flex-col space-y-space-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Dossier Folders</h2>
            <span className="font-body-sm text-body-sm text-secondary font-medium">
              {folders.length} Folders
            </span>
          </div>
          <div className="grid grid-cols-2 gap-space-sm">
            {folders.map((folder) => {
              const isSelected = selectedFolderId === folder.id;
              return (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() =>
                    setSelectedFolderId((prev) => (prev === folder.id ? '' : folder.id))
                  }
                  className={`text-left p-space-md rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98] flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-secondary-container/40 ring-2 ring-secondary'
                      : 'bg-surface-container-lowest'
                  }`}
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary mb-3 group-hover:bg-secondary-container transition-colors">
                      <span className="material-symbols-outlined text-[22px]">{folder.icon}</span>
                    </div>
                    <h3 className="font-label-lg text-label-lg text-on-surface line-clamp-1">
                      {folder.name}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-2">
                      {folder.description}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 flex items-center justify-between text-on-surface-variant">
                    <span className="font-label-md text-label-md">{folder.file_count} files</span>
                    <span className="material-symbols-outlined text-[16px] text-outline group-hover:translate-x-0.5 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Visual Blueprint Spec Sheet Feature Card */}
        <section className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex flex-col space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-secondary">layers</span>
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-secondary">
                Interactive Plan Viewer
              </span>
            </div>
            <span className="font-label-caps text-label-caps bg-surface-container px-2 py-0.5 rounded-full text-on-surface-variant">
              v3.2 Current
            </span>
          </div>
          <div className="relative w-full h-32 rounded-xl overflow-hidden shadow-inner bg-surface-container-high">
            <img
              className="w-full h-full object-cover filter contrast-125 opacity-90"
              alt="Detailed architectural CAD blueprint cross-section rendering for modern luxury residence"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkc2JIKYeV901GwJGf3biBvANNCiY_ks1G4Y4RW7VjzXBOirTJw6UkE6WthcDn4ypxfUFz3sKoTYRB5qQ7jcJJC9DbLLreZKhU19WuytmTNXPIEumSCJi9TBbCHByuQLiBh7Q7Hbh0fOrcJ7Cn1oCAjv1XL4XR6zOdeqX21d5pPxAVx5YFf0y950TFG4CP_1wuh_S8dgxs4tyWD_AVzBsZG82jsam3Wz2qeTHFcAEuEZ0nzGAeuK_u"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent flex items-end p-space-sm">
              <div className="flex items-center justify-between w-full text-on-primary">
                <span className="font-label-md text-label-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">visibility</span>
                  Ground Level Structural Beam Grid
                </span>
                <span className="font-body-sm text-body-sm bg-surface-container-lowest/20 backdrop-blur-md px-2 py-0.5 rounded">
                  DWG / RVT
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Recently Updated / Filtered Documents */}
        <section className="flex flex-col space-y-space-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              {selectedFolderId || searchQuery
                ? 'Matching Documents'
                : 'Recently Updated Documents'}
            </h2>
            <span className="font-body-sm text-body-sm text-secondary font-medium">
              {displayedDocs.length} shown
            </span>
          </div>

          <div className="flex flex-col space-y-space-sm">
            {displayedDocs.length === 0 ? (
              <div className="bg-surface-container-lowest rounded-xl p-6 text-center shadow-sm">
                <p className="font-body-md text-body-md text-on-surface-variant">
                  No matching documents found.
                </p>
              </div>
            ) : (
              displayedDocs.map((doc) => {
                const isDwg = doc.file_type === 'DWG';
                return (
                  <div
                    key={doc.id}
                    className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col space-y-3 transition-all hover:shadow-md"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg flex flex-col items-center justify-center flex-shrink-0 ${
                          isDwg
                            ? 'bg-secondary-container text-on-secondary-container'
                            : 'bg-error-container text-on-error-container'
                        }`}
                      >
                        <span className="font-label-caps text-label-caps font-bold">
                          {doc.file_type}
                        </span>
                        <span className="material-symbols-outlined text-[14px]">{doc.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-label-lg text-label-lg text-on-surface truncate">
                          {doc.title}
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                          {doc.file_date} • {doc.file_size_label}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 font-label-caps text-label-caps px-2 py-0.5 rounded-full ${
                              doc.status_tone === 'secondary'
                                ? 'bg-secondary-container text-on-secondary-container'
                                : doc.status_tone === 'tertiary'
                                  ? 'bg-tertiary-fixed/30 text-on-tertiary-fixed-variant'
                                  : 'bg-surface-container text-on-surface-variant'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                doc.status_tone === 'secondary'
                                  ? 'bg-secondary'
                                  : doc.status_tone === 'tertiary'
                                    ? 'bg-on-tertiary-container'
                                    : 'bg-outline'
                              }`}
                            />
                            {doc.status_badge}
                          </span>
                          <span className="font-body-sm text-body-sm text-outline">
                            {doc.meta_note}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 bg-surface-container-low/50 -mx-space-md -mb-space-md px-space-md py-2.5 rounded-b-xl">
                      <button
                        type="button"
                        onClick={() => handleViewDoc(doc)}
                        className="px-3 py-1.5 rounded-lg bg-surface-container text-on-surface font-label-md text-label-md flex items-center gap-1 hover:bg-surface-container-high transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">visibility</span>
                        View
                      </button>
                      <a
                        href={api.getDocumentDownloadUrl(doc.id)}
                        download
                        onClick={() => showToast(`Downloading ${doc.title}...`)}
                        className="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md flex items-center gap-1 hover:bg-on-primary-fixed-variant transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">download</span>
                        Download
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* 4. Download All / Export Archive */}
        <section className="pt-2">
          <div className="bg-surface-container-highest/60 rounded-2xl p-space-md flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm">
              <span className="material-symbols-outlined text-[26px]">inventory_2</span>
            </div>
            <div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Offline Legal Dossier
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs mx-auto mt-1">
                Complete verified bundle with cryptographic hash verification for homeowner records
                &amp; municipal audits.
              </p>
            </div>
            <button
              type="button"
              disabled={exporting}
              onClick={handleExportDossier}
              className="w-full h-12 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">archive</span>
              <span>
                {exporting
                  ? 'Compiling Dossier...'
                  : `Export Entire Project Dossier (ZIP • ${project.dossier_size_mb} MB)`}
              </span>
            </button>
            <span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">
              SHA-256 Digest: {project.digest_sha256}
            </span>
          </div>
        </section>
      </div>

      {toast && (
        <div className="fixed bottom-20 left-4 right-4 bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-xl shadow-xl flex items-center justify-between z-50">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-[20px] text-secondary-fixed">
              check_circle
            </span>
            <span className="font-body-sm text-body-sm">{toast}</span>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-inverse-on-surface hover:text-white"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      )}
    </main>
  );
}
