var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker/index.js
var DEFAULT_PROJECT_ID = "alex-residence";
function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders
    }
  });
}
__name(json, "json");
function badRequest(message) {
  return json({ error: message }, 400);
}
__name(badRequest, "badRequest");
function notFound(message = "Resource not found") {
  return json({ error: message }, 404);
}
__name(notFound, "notFound");
async function readJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
__name(readJsonBody, "readJsonBody");
async function getProject(db, projectId = DEFAULT_PROJECT_ID) {
  return db.prepare("SELECT * FROM projects WHERE id = ?").bind(projectId).first();
}
__name(getProject, "getProject");
async function handleHealth(env) {
  const row = await env.DB.prepare(
    "SELECT COUNT(*) AS stage_count FROM construction_stages WHERE project_id = ?"
  ).bind(DEFAULT_PROJECT_ID).first();
  return json({
    ok: true,
    database: "cloudflare-d1",
    r2Configured: Boolean(env.VAULT_BUCKET),
    stagesSeeded: row?.stage_count ?? 0
  });
}
__name(handleHealth, "handleHealth");
async function handleDashboard(env) {
  const db = env.DB;
  const project = await getProject(db);
  if (!project) return notFound("Project not found");
  const [stagesRes, featuredLog, homePhotosRes, actionsRes, activeDraw] = await Promise.all([
    db.prepare("SELECT * FROM construction_stages WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare(
      "SELECT * FROM daily_logs WHERE project_id = ? AND is_home_featured = 1 ORDER BY sort_order ASC LIMIT 1"
    ).bind(project.id).first(),
    db.prepare(
      "SELECT * FROM gallery_media WHERE project_id = ? AND is_featured_home = 1 ORDER BY sort_order ASC"
    ).bind(project.id).all(),
    db.prepare("SELECT * FROM home_actions WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare(
      "SELECT * FROM payment_draws WHERE project_id = ? AND is_active_draw = 1 ORDER BY draw_number ASC LIMIT 1"
    ).bind(project.id).first()
  ]);
  return json({
    project,
    stages: stagesRes.results ?? [],
    featuredLog: featuredLog ?? null,
    recentPhotos: homePhotosRes.results ?? [],
    actions: actionsRes.results ?? [],
    activeDraw: activeDraw ?? null
  });
}
__name(handleDashboard, "handleDashboard");
async function handleProjectDetails(env) {
  const db = env.DB;
  const project = await getProject(db);
  if (!project) return notFound("Project not found");
  const [teamRes, stagesRes, permitsRes, notesRes] = await Promise.all([
    db.prepare("SELECT * FROM team_members WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare("SELECT * FROM construction_stages WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare("SELECT * FROM permits WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare(
      "SELECT * FROM field_notes WHERE project_id = ? ORDER BY created_at DESC LIMIT 20"
    ).bind(project.id).all()
  ]);
  return json({
    project,
    team: teamRes.results ?? [],
    stages: stagesRes.results ?? [],
    permits: permitsRes.results ?? [],
    notes: notesRes.results ?? []
  });
}
__name(handleProjectDetails, "handleProjectDetails");
async function handleTimeline(env) {
  const db = env.DB;
  const project = await getProject(db);
  if (!project) return notFound("Project not found");
  const [stagesRes, mediaRes, variancesRes] = await Promise.all([
    db.prepare("SELECT * FROM construction_stages WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare(
      `SELECT sm.* FROM stage_media sm
         JOIN construction_stages cs ON cs.id = sm.stage_id
         WHERE cs.project_id = ?
         ORDER BY sm.sort_order ASC`
    ).bind(project.id).all(),
    db.prepare("SELECT * FROM schedule_variances WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all()
  ]);
  const mediaByStage = /* @__PURE__ */ new Map();
  for (const item of mediaRes.results ?? []) {
    const arr = mediaByStage.get(item.stage_id) ?? [];
    arr.push(item);
    mediaByStage.set(item.stage_id, arr);
  }
  const stages = (stagesRes.results ?? []).map((stage) => ({
    ...stage,
    media: mediaByStage.get(stage.id) ?? []
  }));
  return json({
    project,
    stages,
    variances: variancesRes.results ?? []
  });
}
__name(handleTimeline, "handleTimeline");
async function handleDailyUpdates(env, url) {
  const db = env.DB;
  const project = await getProject(db);
  if (!project) return notFound("Project not found");
  const filter = url.searchParams.get("filter") || "all";
  const [logsRes, tasksRes, photosRes, notesRes] = await Promise.all([
    db.prepare("SELECT * FROM daily_logs WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare(
      `SELECT t.* FROM daily_log_tasks t
         JOIN daily_logs l ON l.id = t.daily_log_id
         WHERE l.project_id = ?
         ORDER BY t.sort_order ASC`
    ).bind(project.id).all(),
    db.prepare(
      `SELECT p.* FROM daily_log_photos p
         JOIN daily_logs l ON l.id = p.daily_log_id
         WHERE l.project_id = ?
         ORDER BY p.sort_order ASC`
    ).bind(project.id).all(),
    db.prepare(
      "SELECT * FROM field_notes WHERE project_id = ? ORDER BY created_at DESC LIMIT 20"
    ).bind(project.id).all()
  ]);
  const tasksByLog = /* @__PURE__ */ new Map();
  for (const t of tasksRes.results ?? []) {
    const arr = tasksByLog.get(t.daily_log_id) ?? [];
    arr.push(t);
    tasksByLog.set(t.daily_log_id, arr);
  }
  const photosByLog = /* @__PURE__ */ new Map();
  for (const p of photosRes.results ?? []) {
    const arr = photosByLog.get(p.daily_log_id) ?? [];
    arr.push(p);
    photosByLog.set(p.daily_log_id, arr);
  }
  let logs = (logsRes.results ?? []).map((log) => {
    let tags = [];
    try {
      tags = JSON.parse(log.category_tags || "[]");
    } catch {
      tags = [];
    }
    const tasks = tasksByLog.get(log.id) ?? [];
    return {
      ...log,
      tags,
      completedTasks: tasks.filter((t) => t.kind === "completed"),
      plannedTasks: tasks.filter((t) => t.kind === "planned"),
      photos: photosByLog.get(log.id) ?? []
    };
  });
  if (filter !== "all") {
    logs = logs.filter((l) => l.tags.includes(filter));
  }
  return json({
    project,
    logs,
    notes: notesRes.results ?? []
  });
}
__name(handleDailyUpdates, "handleDailyUpdates");
async function handleGallery(env, url) {
  const db = env.DB;
  const project = await getProject(db);
  if (!project) return notFound("Project not found");
  const category = url.searchParams.get("category") || "All";
  const [comparison, mediaRes, requestsRes] = await Promise.all([
    db.prepare("SELECT * FROM gallery_comparisons WHERE project_id = ? LIMIT 1").bind(project.id).first(),
    db.prepare(
      "SELECT * FROM gallery_media WHERE project_id = ? AND is_featured_home = 0 ORDER BY sort_order ASC"
    ).bind(project.id).all(),
    db.prepare(
      "SELECT * FROM photo_requests WHERE project_id = ? ORDER BY created_at DESC LIMIT 10"
    ).bind(project.id).all()
  ]);
  let items = mediaRes.results ?? [];
  if (category && category !== "All") {
    if (category === "Drone 360") {
      items = items.filter((m) => m.media_type === "video" || m.category === "Drone 360");
    } else {
      items = items.filter(
        (m) => m.category.toLowerCase() === category.toLowerCase()
      );
    }
  }
  return json({
    project,
    comparison: comparison ?? null,
    items,
    requests: requestsRes.results ?? []
  });
}
__name(handleGallery, "handleGallery");
async function handleLikeMedia(env, mediaId) {
  const db = env.DB;
  const existing = await db.prepare("SELECT * FROM gallery_media WHERE id = ?").bind(mediaId).first();
  if (!existing) return notFound("Media item not found");
  await db.prepare("UPDATE gallery_media SET likes_count = likes_count + 1 WHERE id = ?").bind(mediaId).run();
  const updated = await db.prepare("SELECT * FROM gallery_media WHERE id = ?").bind(mediaId).first();
  return json({ item: updated });
}
__name(handleLikeMedia, "handleLikeMedia");
async function handlePhotoRequest(env, request) {
  const body = await readJsonBody(request);
  if (!body || !body.zoneOrTopic || !String(body.zoneOrTopic).trim()) {
    return badRequest("zoneOrTopic is required");
  }
  const id = `pr-${crypto.randomUUID().slice(0, 8)}`;
  const zone = String(body.zoneOrTopic).trim();
  const notes = body.notes ? String(body.notes).trim() : "";
  await env.DB.prepare(
    "INSERT INTO photo_requests (id, project_id, zone_or_topic, notes, status) VALUES (?, ?, ?, ?, ?)"
  ).bind(id, DEFAULT_PROJECT_ID, zone, notes, "requested").run();
  const created = await env.DB.prepare("SELECT * FROM photo_requests WHERE id = ?").bind(id).first();
  return json({ request: created }, 201);
}
__name(handlePhotoRequest, "handlePhotoRequest");
async function handleDocuments(env, url) {
  const db = env.DB;
  const project = await getProject(db);
  if (!project) return notFound("Project not found");
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();
  const folderId = (url.searchParams.get("folderId") || "").trim();
  const [foldersRes, docsRes] = await Promise.all([
    db.prepare("SELECT * FROM document_folders WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare("SELECT * FROM documents WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all()
  ]);
  let documents = docsRes.results ?? [];
  if (folderId) {
    documents = documents.filter((d) => d.folder_id === folderId);
  }
  if (q) {
    documents = documents.filter(
      (d) => d.title.toLowerCase().includes(q) || d.status_badge.toLowerCase().includes(q) || d.file_type.toLowerCase().includes(q) || d.meta_note.toLowerCase().includes(q)
    );
  }
  return json({
    project,
    folders: foldersRes.results ?? [],
    documents,
    metrics: {
      totalFiles: 34,
      municipalSanctions: 4,
      signedContracts: 8,
      asBuiltDrawings: 12
    }
  });
}
__name(handleDocuments, "handleDocuments");
async function handleDocumentDownload(env, docId) {
  const doc = await env.DB.prepare("SELECT * FROM documents WHERE id = ?").bind(docId).first();
  if (!doc) return notFound("Document not found");
  if (env.VAULT_BUCKET && doc.r2_key) {
    const obj = await env.VAULT_BUCKET.get(doc.r2_key);
    if (obj) {
      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      headers.set("Content-Disposition", `attachment; filename="${doc.title}.${doc.file_type.toLowerCase()}"`);
      return new Response(obj.body, { headers });
    }
  }
  const summaryPayload = [
    `BuildCraft Vault Document Record`,
    `Title: ${doc.title}`,
    `Type: ${doc.file_type}`,
    `Date: ${doc.file_date}`,
    `Size: ${doc.file_size_label}`,
    `Status: ${doc.status_badge} ${doc.meta_note}`,
    `R2 Key: ${doc.r2_key || "N/A"}`,
    doc.external_url ? `Source URL: ${doc.external_url}` : ""
  ].filter(Boolean).join("\n");
  return new Response(summaryPayload, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${doc.id}-record.txt"`
    }
  });
}
__name(handleDocumentDownload, "handleDocumentDownload");
async function handleDocumentsExport(env) {
  const db = env.DB;
  const project = await getProject(db);
  if (!project) return notFound("Project not found");
  const docsRes = await db.prepare("SELECT * FROM documents WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all();
  const manifest = {
    project: project.name,
    refCode: project.ref_code,
    digestSha256: project.digest_sha256,
    exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
    documentCount: (docsRes.results ?? []).length,
    documents: docsRes.results ?? []
  };
  return new Response(JSON.stringify(manifest, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${project.ref_code}-dossier-manifest.json"`
    }
  });
}
__name(handleDocumentsExport, "handleDocumentsExport");
async function handlePayments(env) {
  const db = env.DB;
  const project = await getProject(db);
  if (!project) return notFound("Project not found");
  const drawsRes = await db.prepare("SELECT * FROM payment_draws WHERE project_id = ? ORDER BY draw_number ASC").bind(project.id).all();
  const draws = drawsRes.results ?? [];
  const activeDraw = draws.find((d) => d.is_active_draw === 1 && d.status === "pending") || draws.find((d) => d.status === "pending") || null;
  return json({
    project,
    draws,
    activeDraw
  });
}
__name(handlePayments, "handlePayments");
async function handleAuthorizeDraw(env, drawId) {
  const db = env.DB;
  const draw = await db.prepare("SELECT * FROM payment_draws WHERE id = ?").bind(drawId).first();
  if (!draw) return notFound("Payment draw not found");
  if (draw.status === "paid") {
    return json({ draw, project: await getProject(db, draw.project_id) });
  }
  const project = await getProject(db, draw.project_id);
  const newPaid = project.paid_to_date_inr + draw.amount_inr;
  const newRemaining = Math.max(0, project.total_contract_inr - newPaid);
  const newInVerification = Math.max(0, project.in_verification_inr - draw.amount_inr);
  await db.batch([
    db.prepare(
      `UPDATE payment_draws
         SET status = 'paid',
             status_badge = 'Paid',
             subtitle = 'Authorized & Released via Escrow',
             cleared_date_label = '28 Sept 2026',
             is_active_draw = 0
         WHERE id = ?`
    ).bind(drawId),
    db.prepare(
      `UPDATE projects
         SET paid_to_date_inr = ?,
             remaining_inr = ?,
             in_verification_inr = ?
         WHERE id = ?`
    ).bind(newPaid, newRemaining, newInVerification, project.id)
  ]);
  const updatedProject = await getProject(db, project.id);
  const updatedDraw = await db.prepare("SELECT * FROM payment_draws WHERE id = ?").bind(drawId).first();
  return json({ draw: updatedDraw, project: updatedProject });
}
__name(handleAuthorizeDraw, "handleAuthorizeDraw");
async function handleMaterials(env, url) {
  const db = env.DB;
  const project = await getProject(db);
  if (!project) return notFound("Project not found");
  const category = url.searchParams.get("category") || "all";
  const [catsRes, matsRes, deadlinesRes, visitsRes] = await Promise.all([
    db.prepare("SELECT * FROM material_categories WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare("SELECT * FROM materials WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare("SELECT * FROM material_deadlines WHERE project_id = ? ORDER BY sort_order ASC").bind(project.id).all(),
    db.prepare("SELECT * FROM studio_visits WHERE project_id = ? ORDER BY created_at DESC LIMIT 5").bind(project.id).all()
  ]);
  const allMaterials = matsRes.results ?? [];
  const filtered = category === "all" ? allMaterials : allMaterials.filter((m) => m.category_slug === category);
  const pendingTotal = allMaterials.filter((m) => m.status === "pending").length;
  return json({
    project,
    categories: catsRes.results ?? [],
    materials: filtered,
    deadlines: deadlinesRes.results ?? [],
    visits: visitsRes.results ?? [],
    summary: {
      totalPortfolioCount: 28,
      chosenCount: 28 - pendingTotal,
      pendingCount: pendingTotal,
      allowanceVariance: "+\u20B918,400 total"
    }
  });
}
__name(handleMaterials, "handleMaterials");
async function handleApproveMaterial(env, materialId) {
  const db = env.DB;
  const existing = await db.prepare("SELECT * FROM materials WHERE id = ?").bind(materialId).first();
  if (!existing) return notFound("Material selection not found");
  await db.prepare(
    `UPDATE materials
       SET status = 'approved',
           approved_date_label = '28 Sept',
           production_stage_label = 'Locked into Order'
       WHERE id = ?`
  ).bind(materialId).run();
  const updated = await db.prepare("SELECT * FROM materials WHERE id = ?").bind(materialId).first();
  return json({ material: updated });
}
__name(handleApproveMaterial, "handleApproveMaterial");
async function handleRequestAlternative(env, materialId, request) {
  const db = env.DB;
  const existing = await db.prepare("SELECT * FROM materials WHERE id = ?").bind(materialId).first();
  if (!existing) return notFound("Material selection not found");
  const body = await readJsonBody(request) || {};
  const noteText = body.note ? String(body.note).trim() : `Requested alternative options for ${existing.title}`;
  await db.batch([
    db.prepare("UPDATE materials SET alternative_requested = 1 WHERE id = ?").bind(materialId),
    db.prepare(
      "INSERT INTO field_notes (id, project_id, author_name, recipient, context, message) VALUES (?, ?, ?, ?, ?, ?)"
    ).bind(
      `fn-${crypto.randomUUID().slice(0, 8)}`,
      existing.project_id,
      "Alex (Homeowner)",
      "Sarah Lin \u2022 Lead Architect",
      `Material Alternative: ${existing.title}`,
      noteText
    )
  ]);
  const updated = await db.prepare("SELECT * FROM materials WHERE id = ?").bind(materialId).first();
  return json({ material: updated });
}
__name(handleRequestAlternative, "handleRequestAlternative");
async function handleScheduleVisit(env, request) {
  const body = await readJsonBody(request) || {};
  const preferredDate = String(body.preferredDate || "Saturday, 3 Oct 2026 \u2022 11:00 AM").trim();
  const notes = body.notes ? String(body.notes).trim() : "Inspect live slab bookmatching & swatches";
  const id = `sv-${crypto.randomUUID().slice(0, 8)}`;
  await env.DB.prepare(
    "INSERT INTO studio_visits (id, project_id, preferred_date, notes, status) VALUES (?, ?, ?, ?, ?)"
  ).bind(id, DEFAULT_PROJECT_ID, preferredDate, notes, "scheduled").run();
  const created = await env.DB.prepare("SELECT * FROM studio_visits WHERE id = ?").bind(id).first();
  return json({ visit: created }, 201);
}
__name(handleScheduleVisit, "handleScheduleVisit");
async function handleConfirmAction(env, actionId, request) {
  const db = env.DB;
  const existing = await db.prepare("SELECT * FROM home_actions WHERE id = ?").bind(actionId).first();
  if (!existing) return notFound("Action item not found");
  const body = await readJsonBody(request) || {};
  const nextStatus = body.status || "completed";
  await db.prepare("UPDATE home_actions SET status = ? WHERE id = ?").bind(nextStatus, actionId).run();
  const updated = await db.prepare("SELECT * FROM home_actions WHERE id = ?").bind(actionId).first();
  return json({ action: updated });
}
__name(handleConfirmAction, "handleConfirmAction");
async function handleCreateFieldNote(env, request) {
  const body = await readJsonBody(request);
  if (!body || !body.message || !String(body.message).trim()) {
    return badRequest("message is required");
  }
  const id = `fn-${crypto.randomUUID().slice(0, 8)}`;
  const authorName = String(body.authorName || "Alex (Homeowner)").trim();
  const recipient = body.recipient ? String(body.recipient).trim() : null;
  const context = String(body.context || "Daily Site Update").trim();
  const message = String(body.message).trim();
  await env.DB.prepare(
    "INSERT INTO field_notes (id, project_id, author_name, recipient, context, message) VALUES (?, ?, ?, ?, ?, ?)"
  ).bind(id, DEFAULT_PROJECT_ID, authorName, recipient, context, message).run();
  const created = await env.DB.prepare("SELECT * FROM field_notes WHERE id = ?").bind(id).first();
  return json({ note: created }, 201);
}
__name(handleCreateFieldNote, "handleCreateFieldNote");
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method.toUpperCase();
    if (path.startsWith("/api/")) {
      try {
        if (method === "GET" && path === "/api/health") return await handleHealth(env);
        if (method === "GET" && path === "/api/dashboard") return await handleDashboard(env);
        if (method === "GET" && path === "/api/project") return await handleProjectDetails(env);
        if (method === "GET" && path === "/api/timeline") return await handleTimeline(env);
        if (method === "GET" && path === "/api/daily-updates") return await handleDailyUpdates(env, url);
        if (method === "GET" && path === "/api/gallery") return await handleGallery(env, url);
        if (method === "POST" && path === "/api/gallery/requests") return await handlePhotoRequest(env, request);
        if (method === "GET" && path === "/api/documents") return await handleDocuments(env, url);
        if (method === "POST" && path === "/api/documents/export") return await handleDocumentsExport(env);
        if (method === "GET" && path === "/api/payments") return await handlePayments(env);
        if (method === "GET" && path === "/api/materials") return await handleMaterials(env, url);
        if (method === "POST" && path === "/api/materials/visits") return await handleScheduleVisit(env, request);
        if (method === "POST" && path === "/api/field-notes") return await handleCreateFieldNote(env, request);
        const likeMatch = path.match(/^\/api\/gallery\/([^/]+)\/like$/);
        if (method === "POST" && likeMatch) {
          return await handleLikeMedia(env, decodeURIComponent(likeMatch[1]));
        }
        const docDownloadMatch = path.match(/^\/api\/documents\/([^/]+)\/download$/);
        if (method === "GET" && docDownloadMatch) {
          return await handleDocumentDownload(env, decodeURIComponent(docDownloadMatch[1]));
        }
        const drawAuthMatch = path.match(/^\/api\/payments\/draws\/([^/]+)\/authorize$/);
        if (method === "POST" && drawAuthMatch) {
          return await handleAuthorizeDraw(env, decodeURIComponent(drawAuthMatch[1]));
        }
        const matApproveMatch = path.match(/^\/api\/materials\/([^/]+)\/approve$/);
        if (method === "POST" && matApproveMatch) {
          return await handleApproveMaterial(env, decodeURIComponent(matApproveMatch[1]));
        }
        const matAltMatch = path.match(/^\/api\/materials\/([^/]+)\/request-alternative$/);
        if (method === "POST" && matAltMatch) {
          return await handleRequestAlternative(env, decodeURIComponent(matAltMatch[1]), request);
        }
        const homeActionMatch = path.match(/^\/api\/home-actions\/([^/]+)\/confirm$/);
        if (method === "POST" && homeActionMatch) {
          return await handleConfirmAction(env, decodeURIComponent(homeActionMatch[1]), request);
        }
        return notFound(`Unknown API route: ${method} ${path}`);
      } catch (err) {
        return json(
          { error: err instanceof Error ? err.message : "Internal Worker Error" },
          500
        );
      }
    }
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return notFound();
  }
};

// ../../../../../opt/homebrew/lib/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../../../../opt/homebrew/lib/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    return Response.json(error, {
      status: 500,
      headers: { "MF-Experimental-Error-Stack": "true" }
    });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-6inPrF/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = worker_default;

// ../../../../../opt/homebrew/lib/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-6inPrF/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
