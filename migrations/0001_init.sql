-- Cloudflare D1 Schema for BuildCraft / ARCHV1 Construction Tracker
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  ref_code TEXT NOT NULL,
  name TEXT NOT NULL,
  brand_subtitle TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  owner_avatar_url TEXT NOT NULL,
  logo_url TEXT NOT NULL,
  location TEXT NOT NULL,
  short_location TEXT NOT NULL,
  property_type TEXT NOT NULL,
  architectural_style TEXT NOT NULL,
  built_up_area_sqft INTEGER NOT NULL,
  amenities_primary TEXT NOT NULL,
  amenities_secondary TEXT NOT NULL,
  layout_config TEXT NOT NULL,
  commencement_date TEXT NOT NULL,
  handover_target TEXT NOT NULL,
  days_remaining INTEGER NOT NULL,
  progress_percent INTEGER NOT NULL,
  timeline_completion_percent INTEGER NOT NULL,
  progress_weekly_delta TEXT NOT NULL,
  current_phase_number INTEGER NOT NULL,
  total_phases INTEGER NOT NULL,
  current_milestone_title TEXT NOT NULL,
  current_milestone_short TEXT NOT NULL,
  approval_badge TEXT NOT NULL,
  schedule_status TEXT NOT NULL,
  schedule_headline TEXT NOT NULL,
  schedule_subline TEXT NOT NULL,
  variance_days INTEGER NOT NULL DEFAULT 0,
  hero_image_url TEXT NOT NULL,
  total_contract_inr INTEGER NOT NULL,
  paid_to_date_inr INTEGER NOT NULL,
  in_verification_inr INTEGER NOT NULL,
  remaining_inr INTEGER NOT NULL,
  escrow_provider TEXT NOT NULL,
  escrow_tier TEXT NOT NULL,
  escrow_account_masked TEXT NOT NULL,
  usd_rate REAL NOT NULL,
  digest_sha256 TEXT NOT NULL,
  dossier_size_mb INTEGER NOT NULL,
  weather_temp_c INTEGER NOT NULL,
  weather_icon TEXT NOT NULL,
  today_label TEXT NOT NULL,
  sync_status_label TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS team_members (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  phone TEXT NOT NULL,
  avatar_url TEXT NOT NULL,
  is_online INTEGER NOT NULL DEFAULT 0,
  is_primary_lead INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS construction_stages (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  stage_number INTEGER NOT NULL,
  phase_label TEXT NOT NULL,
  title TEXT NOT NULL,
  short_name TEXT NOT NULL,
  timeline_title TEXT NOT NULL,
  description TEXT NOT NULL,
  timeline_description TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('completed', 'active', 'upcoming')),
  status_badge TEXT NOT NULL,
  timeline_badge TEXT NOT NULL,
  completed_date TEXT,
  start_date TEXT,
  target_date TEXT,
  progress_percent INTEGER NOT NULL DEFAULT 0,
  subcontractor TEXT,
  current_focus TEXT,
  lead_note TEXT,
  gantt_label TEXT,
  gantt_progress INTEGER,
  gantt_order INTEGER,
  media_summary_label TEXT,
  icon TEXT NOT NULL DEFAULT 'check',
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS stage_media (
  id TEXT PRIMARY KEY,
  stage_id TEXT NOT NULL REFERENCES construction_stages(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  alt_text TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS schedule_variances (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  event_date TEXT NOT NULL,
  status TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS permits (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  status TEXT NOT NULL,
  badge_tone TEXT NOT NULL,
  icon TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS daily_logs (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  log_number INTEGER NOT NULL,
  log_date_label TEXT NOT NULL,
  iso_date TEXT NOT NULL,
  status TEXT NOT NULL,
  status_badge TEXT NOT NULL,
  stage_label TEXT NOT NULL,
  headline TEXT NOT NULL,
  summary TEXT,
  category_tags TEXT NOT NULL,
  crew_summary TEXT,
  crew_count_badge TEXT,
  pm_name TEXT,
  pm_initials TEXT,
  pm_role TEXT,
  pm_note TEXT,
  lead_inspector_label TEXT,
  inspection_passed INTEGER NOT NULL DEFAULT 0,
  is_home_featured INTEGER NOT NULL DEFAULT 0,
  home_badge TEXT,
  home_title TEXT,
  home_summary TEXT,
  home_photo_url TEXT,
  home_photo_caption TEXT,
  home_photo_alt TEXT,
  home_pm_quote_author TEXT,
  home_pm_quote TEXT,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS daily_log_tasks (
  id TEXT PRIMARY KEY,
  daily_log_id TEXT NOT NULL REFERENCES daily_logs(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('completed', 'planned')),
  description TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS daily_log_photos (
  id TEXT PRIMARY KEY,
  daily_log_id TEXT NOT NULL REFERENCES daily_logs(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  label TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  aspect TEXT NOT NULL DEFAULT 'square',
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS home_actions (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  category_label TEXT NOT NULL,
  due_label TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  tone TEXT NOT NULL,
  primary_cta TEXT NOT NULL,
  primary_route TEXT,
  secondary_cta TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS gallery_comparisons (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  badge_primary TEXT NOT NULL,
  badge_secondary TEXT NOT NULL,
  before_image_url TEXT NOT NULL,
  before_label TEXT NOT NULL,
  before_alt TEXT NOT NULL,
  after_image_url TEXT NOT NULL,
  after_label TEXT NOT NULL,
  after_alt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS gallery_media (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  media_type TEXT NOT NULL DEFAULT 'photo',
  duration_label TEXT,
  badge_label TEXT,
  badge_tone TEXT,
  capture_date TEXT NOT NULL,
  camera_meta TEXT NOT NULL,
  zone_label TEXT NOT NULL,
  image_url TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  likes_count INTEGER NOT NULL DEFAULT 0,
  comments_count INTEGER NOT NULL DEFAULT 0,
  is_featured_home INTEGER NOT NULL DEFAULT 0,
  home_subtitle TEXT,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS photo_requests (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  zone_or_topic TEXT NOT NULL,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'requested',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS document_folders (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  file_count INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  folder_id TEXT NOT NULL REFERENCES document_folders(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_date TEXT NOT NULL,
  file_size_label TEXT NOT NULL,
  status_badge TEXT NOT NULL,
  status_tone TEXT NOT NULL,
  meta_note TEXT NOT NULL,
  r2_key TEXT,
  external_url TEXT,
  icon TEXT NOT NULL,
  is_recent INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS payment_draws (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  draw_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  short_title TEXT NOT NULL,
  amount_inr INTEGER NOT NULL,
  display_amount_override TEXT,
  status TEXT NOT NULL CHECK (status IN ('paid', 'pending', 'scheduled', 'retention')),
  status_badge TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  due_date_label TEXT,
  cleared_date_label TEXT,
  verification_note TEXT,
  is_active_draw INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS material_categories (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS materials (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  category_slug TEXT NOT NULL,
  location_tag TEXT NOT NULL,
  title TEXT NOT NULL,
  spec_subtitle TEXT NOT NULL,
  finish_label TEXT NOT NULL,
  finish_swatch_class TEXT NOT NULL,
  image_url TEXT NOT NULL,
  image_badge TEXT,
  allowance_label_key TEXT,
  allowance_value TEXT,
  line_item_label_key TEXT,
  line_item_value TEXT,
  line_item_tone TEXT NOT NULL DEFAULT 'secondary',
  status TEXT NOT NULL CHECK (status IN ('pending', 'approved')),
  approved_date_label TEXT,
  production_stage_label TEXT,
  alternative_requested INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS material_deadlines (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  due_label TEXT NOT NULL,
  season_label TEXT NOT NULL,
  icon TEXT NOT NULL,
  is_urgent INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS studio_visits (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  preferred_date TEXT NOT NULL,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'scheduled',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS field_notes (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  recipient TEXT,
  context TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
