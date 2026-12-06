/**
 * Fetch client for the BuildCraft Cloudflare D1 Database API Worker.
 * Set VITE_API_BASE_URL when the frontend stays on its existing hosting
 * and calls the deployed Cloudflare D1 Worker remotely; defaults to same-origin /api
 * (proxied to http://127.0.0.1:8787 during Vite dev).
 */

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

function apiUrl(path) {
  return `${API_BASE}${path}`;
}

async function request(path, options = {}) {
  const res = await fetch(apiUrl(path), {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const payload = await res.json();
      if (payload?.error) message = payload.error;
    } catch {
      // ignore non-JSON error bodies
    }
    throw new Error(message);
  }

  return res.json();
}

export const api = {
  getDashboard: () => request('/api/dashboard'),
  getProject: () => request('/api/project'),
  getTimeline: () => request('/api/timeline'),
  getDailyUpdates: (filter = 'all') =>
    request(`/api/daily-updates?filter=${encodeURIComponent(filter)}`),
  getGallery: (category = 'All') =>
    request(`/api/gallery?category=${encodeURIComponent(category)}`),
  likeMedia: (mediaId) =>
    request(`/api/gallery/${encodeURIComponent(mediaId)}/like`, { method: 'POST' }),
  requestPhoto: (zoneOrTopic, notes = '') =>
    request('/api/gallery/requests', {
      method: 'POST',
      body: JSON.stringify({ zoneOrTopic, notes }),
    }),
  getDocuments: (q = '', folderId = '') => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (folderId) params.set('folderId', folderId);
    const qs = params.toString();
    return request(`/api/documents${qs ? `?${qs}` : ''}`);
  },
  getDocumentDownloadUrl: (docId) =>
    apiUrl(`/api/documents/${encodeURIComponent(docId)}/download`),
  exportDossier: async () => {
    const res = await fetch(apiUrl('/api/documents/export'), { method: 'POST' });
    if (!res.ok) throw new Error('Failed to export dossier');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BC-2026-8841-dossier-manifest.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
  getPayments: () => request('/api/payments'),
  authorizeDraw: (drawId) =>
    request(`/api/payments/draws/${encodeURIComponent(drawId)}/authorize`, {
      method: 'POST',
    }),
  getMaterials: (category = 'all') =>
    request(`/api/materials?category=${encodeURIComponent(category)}`),
  approveMaterial: (materialId) =>
    request(`/api/materials/${encodeURIComponent(materialId)}/approve`, {
      method: 'POST',
    }),
  requestMaterialAlternative: (materialId, note = '') =>
    request(`/api/materials/${encodeURIComponent(materialId)}/request-alternative`, {
      method: 'POST',
      body: JSON.stringify({ note }),
    }),
  scheduleStudioVisit: (preferredDate, notes = '') =>
    request('/api/materials/visits', {
      method: 'POST',
      body: JSON.stringify({ preferredDate, notes }),
    }),
  confirmHomeAction: (actionId, status = 'completed') =>
    request(`/api/home-actions/${encodeURIComponent(actionId)}/confirm`, {
      method: 'POST',
      body: JSON.stringify({ status }),
    }),
  createFieldNote: ({ authorName, recipient, context, message }) =>
    request('/api/field-notes', {
      method: 'POST',
      body: JSON.stringify({ authorName, recipient, context, message }),
    }),
};
