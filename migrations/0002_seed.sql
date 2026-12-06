-- Seed data extracted from BuildCraft / ARCHV1 static frontend

INSERT OR REPLACE INTO projects (
  id, ref_code, name, brand_subtitle, owner_name, owner_avatar_url, logo_url,
  location, short_location, property_type, architectural_style, built_up_area_sqft,
  amenities_primary, amenities_secondary, layout_config, commencement_date, handover_target,
  days_remaining, progress_percent, timeline_completion_percent, progress_weekly_delta,
  current_phase_number, total_phases, current_milestone_title, current_milestone_short,
  approval_badge, schedule_status, schedule_headline, schedule_subline, variance_days,
  hero_image_url, total_contract_inr, paid_to_date_inr, in_verification_inr, remaining_inr,
  escrow_provider, escrow_tier, escrow_account_masked, usd_rate, digest_sha256,
  dossier_size_mb, weather_temp_c, weather_icon, today_label, sync_status_label
) VALUES (
  'alex-residence',
  'BC-2026-8841',
  'Alex Residence',
  'BuildCraft Residence',
  'Alex',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC7z-HSF4rdhyOHxLBtNyV0KIECvWswkVQGJE8u7gMs6NRyhBbjFBiCtaHoW1Igp0PxtZ3I-AIrMVn2aVivvUyQY3B90bjjHOs4Eaov7QqK2Uc7Gxkrk8ZBnpqlrBrnfmTyh-tS14zotHaGg6F1T2_z5nZ4R81feM1exOE_jhAPmiazt8QTFsnZZLa-6kB1JdQ_VH66_or4Vr-HmdxpVN61ncIcmaHTJ2XnZfacytlSL4WKmBotKAZ1',
  'https://lh3.googleusercontent.com/aida/AEtjO1W-fiCpjhw25sckCvjvKxcnLQJ-wXhdhih6HIFE9udmpwWnyyS83H1sO23EvDOzaqLNrdhJfq2wJPw5CVsMMSgsbban1ZNdYN31rAak5MdXZEEtfzrKAm4i0pXyDG0bGDEAq410nD1iZK6Wo77ljCBEiIEO-4BHay6EUFL6kYez37TLjROV8mUHqD6z7BiIcFmmqCXSREzbSnLJ9gc62yxo4gPQmfhyvZGLULG-BFL7mU1Ywyx5E0wy3g',
  'Plot 42, Sector 8, Emerald Hills Valley',
  'Plot 42, Emerald Hills',
  'G+1 Luxury Villa',
  'Modern Biophilic Minimalist',
  3850,
  'Private Pool',
  'Plus Home Theatre',
  '4 Bedrooms, 5 Baths',
  '15 Jan 2026',
  '20 Dec 2026',
  82,
  68,
  62,
  '+4% this week',
  5,
  9,
  'Electrical & Plumbing',
  'Electrical',
  'RERA Approved',
  'On Schedule',
  'Target Milestones On Track',
  'Zero structural delay recorded',
  0,
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAkbp1m7QH8BIwsQ_bfRMmgcKnFKLVBowM93j567cN6pUw2RbryO5b6WpkuA8RajEJQ34X_yvBbFwEei__drcYKZrywuojVVbn94kGSnTCggW0gA8_Hfm_Rymj-h0HyAiiUcRLgEEOuOJRY5BCkhtIpfi8o2-3yVyXCuv1zEnjzCeFia90i44A6tor53jSqv3wW26872fMyfgfJ8Q_dpGdUCHFIG40DZ0U2iezWQxMWw3rMKYvIa0Y3',
  4600000,
  1850000,
  750000,
  2750000,
  'Axis Trustee Escrow Protected',
  'Tier-1 Escrow',
  'Axis Trustee Services • A/C #****9821',
  84.0,
  'e3b0c44298fc1c149afbf4c8996f',
  142,
  24,
  'sunny',
  'Today, 28 Sept 2026',
  'Synced 8m ago'
);

-- Team Members
INSERT OR REPLACE INTO team_members (
  id, project_id, name, role, company, phone, avatar_url, is_online, is_primary_lead, sort_order
) VALUES
(
  'tm-mark-sterling', 'alex-residence', 'Mark Sterling', 'Principal Project Mgr',
  'BuildCraft Prime', '+1555019283',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBcjy57aL3MwWb0wJv7AOvoby1v3tdB0I2lwxuBzDFVRil-W1fLmdYmr41wjRXDBKWCBmJIQWNSEcKEyjHGWmURlNkj1KE5KXxKvfkdo0bhYSDz60wybIufL2gciEJlicq9396cQ6_5Y3bl_Cu866MXvfE3sVjbOq9PiKUBBeSwEABjrH50b00nKG1Dwqk1uh9VzGO7z0ypSbm6IzPUVOmv83_ODt7XZLtlQlq3uGtrkmWXTnJphP0p',
  1, 1, 1
),
(
  'tm-sarah-lin', 'alex-residence', 'Sarah Lin', 'Lead Architect & Interiors',
  'Studio Atelier', '+1555019284',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCgB7fHXDx_WaoHZKwxiln-IZ_MOpTQ3ABzOdVbzdJq7Cvxbk5CJ-TdXU0xQKwZbu9i5KIckfrCO1BJm-leVrjBTm5ZyrxTLpRWZKWCn5GOPk9rQbQ4VToN3vF2fboq0Z2eisPKXlVPp1LocjtE9Zb2qfw46gaBiQHKd7Asl4y6F6x3H3yDiEevF33IzDhguLM1A0E1bV1_B_M82xMDelrf_PnlvQ0WKViqHucnsnb7jTS9GDpsZtWn',
  0, 0, 2
),
(
  'tm-david-kumar', 'alex-residence', 'David Kumar', 'Quality & Structural Eng',
  'Apex Engineering', '+1555019285',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCRNldzOi6Me3KKJyUiMicme4kQEh5ijH1TxRzd9b_V_sciH-YtdjlwUNc0PhzsCTzWwIEOCs5UtzgPoEKEUDEjnFZ7lTwe3nj35miHEX2bjbdCIeRcYedk4WUMb7eEaZzITTj5OJ0-vGkoJ3-t4jdDaEwsHCmGBm3ydjfqxPbH6Q5lSjH5uMyPqDpwaOkVBGRUn4ct4Wrg10m0Bd59Vx_ffcO6EFiQeDnhStQLwieA_YshpzyX-_m0',
  0, 0, 3
);

-- Construction Stages (9 stages total, used across HomeDashboard, ProjectDetails, ConstructionTimeline)
INSERT OR REPLACE INTO construction_stages (
  id, project_id, stage_number, phase_label, title, short_name, timeline_title,
  description, timeline_description, status, status_badge, timeline_badge,
  completed_date, start_date, target_date, progress_percent, subcontractor,
  current_focus, lead_note, gantt_label, gantt_progress, gantt_order,
  media_summary_label, icon, sort_order
) VALUES
(
  'stage-1', 'alex-residence', 1, 'Phase 01', '1. Planning & Approvals', 'Planning',
  'Planning & Municipal Approvals',
  'Architectural blueprints verified, green corridor clearances cleared, structural sign-off approved.',
  'Architectural blueprints verified, green corridor clearances cleared, and municipal sanctions completed.',
  'completed', 'Completed 28 Jan • 100%', 'Completed',
  '28 Jan 2026', '02 Jan 2026', '28 Jan 2026', 100, 'Urban Arch Solutions',
  NULL, NULL, NULL, NULL, NULL, NULL, 'check', 1
),
(
  'stage-2', 'alex-residence', 2, 'Phase 01', '2. Excavation & Foundation', 'Foundation',
  'Foundation Completed',
  'Raft foundation laid with anti-termite barrier treatment. Soil load testing cleared at 180 kPa.',
  'PCC, footing casting, anti-termite treatment completed and certified by structural inspector.',
  'completed', 'Completed 12 Feb • 100%', 'Completed • On Time',
  '12 Feb 2026', '29 Jan 2026', '12 Feb 2026', 100, 'Titan Geo Foundations',
  NULL, NULL, '1. Foundation & Footing', 100, 1, '14 photos', 'check', 2
),
(
  'stage-3', 'alex-residence', 3, 'Phase 02', '3. RCC Superstructure', 'Structure',
  'Structure & Slab Completed',
  'Columns, beams, and first-floor reinforced slab curing completed. Cube compressive test: 32 MPa.',
  'Ground & first floor RCC roof slabs cured for 21 days with 100% cube test pass.',
  'completed', 'Completed 18 Apr • 100%', '4 days ahead',
  '18 Apr 2026', '14 Feb 2026', '22 Apr 2026', 100, 'Apex ReadyMix',
  NULL, NULL, '2. RCC Superstructure', 100, 2, '28 photos • 1 drone scan', 'check', 3
),
(
  'stage-4', 'alex-residence', 4, 'Phase 03', '4. Brickwork & Masonry', 'Brickwork',
  'Brickwork & Partition Walls',
  'Autoclaved Aerated Concrete (AAC) blocks installed for thermal efficiency. Lintels and chases completed.',
  'AAC blockwork done for perimeter and internal partitions with seismic lintel bands installed.',
  'completed', 'Completed 30 Jun • 100%', 'Completed',
  '30 Jun 2026', '20 Apr 2026', '30 Jun 2026', 100, 'Prime Masonry Works',
  NULL, NULL, '3. Partition Blockwork', 100, 3, NULL, 'check', 4
),
(
  'stage-5', 'alex-residence', 5, 'Phase 04', '5. Electrical & Plumbing', 'Electrical & Plumbing',
  'Electrical & Plumbing Rough-ins',
  'Conduit piping in ceiling slabs finished. PEX water distribution manifolds underway on first-floor suites.',
  'Started 15 Aug 2026 • Target: 10 Oct 2026',
  'active', 'In Progress • Target 10 Oct', 'ACTIVE STAGE',
  NULL, '15 Aug 2026', '10 Oct 2026', 65, 'HydroVolt MEP',
  'Conduits laid in living & bedrooms. Copper piping pressure test scheduled 3 Oct.',
  'Master MEP Lead on site today',
  '4. MEP Rough-ins (Active)', 65, 4, 'Site Shot', 'refresh', 5
),
(
  'stage-6', 'alex-residence', 6, 'Phase 05', '6. Flooring & Tiling', 'Flooring',
  'Flooring, Waterproofing & Tiling',
  'Italian statuario marble and fluted porcelain tiles unloaded in climate-controlled garage storage.',
  'Expected 12 Oct – 05 Nov 2026',
  'upcoming', 'Material staged on site • 20%', 'Upcoming',
  NULL, '12 Oct 2026', '05 Nov 2026', 20, 'Milano Surfacecraft',
  'Italian marble slabs delivered to climate warehouse.', NULL,
  '5. Waterproofing & Tiling', 0, 5, NULL, 'inventory_2', 6
),
(
  'stage-7', 'alex-residence', 7, 'Phase 06', '7. Plaster & Painting', 'Painting',
  'Internal & External Painting',
  'Pre-application lime plaster primer scheduled immediately post electrical wall boxing inspection.',
  'Expected 06 Nov – 25 Nov 2026',
  'upcoming', 'Upcoming (Target: Nov 2026) • 0%', 'Upcoming',
  NULL, '06 Nov 2026', '25 Nov 2026', 0, NULL,
  NULL, NULL, NULL, NULL, NULL, NULL, 'format_paint', 7
),
(
  'stage-8', 'alex-residence', 8, 'Phase 07', '8. Finishing & Snagging', 'Finishing',
  'Final Snagging & Quality Inspection',
  'Deep quality audit across all surfaces, waterproofing joints, and millwork tolerances.',
  'Expected 01 Dec – 15 Dec 2026',
  'upcoming', 'Expected Dec 2026 • 0%', 'Quality Audit',
  NULL, '01 Dec 2026', '15 Dec 2026', 0, NULL,
  NULL, NULL, NULL, NULL, NULL, NULL, 'verified', 8
),
(
  'stage-9', 'alex-residence', 9, 'Grand Finale', '9. Fixtures & Handover', 'Handover',
  'Official Handover & Key Ceremony',
  'Smart home hub calibration, landscape plant placement, and official client keys ceremony.',
  '20 Dec 2026 • Title transfer, welcome package, smart home automation orientation.',
  'upcoming', 'Final Phase (Dec 2026) • 0%', 'Target Handover',
  NULL, '16 Dec 2026', '20 Dec 2026', 0, NULL,
  NULL, NULL, NULL, NULL, NULL, NULL, 'key', 9
);

-- Stage Media
INSERT OR REPLACE INTO stage_media (id, stage_id, image_url, caption, alt_text, sort_order) VALUES
('sm-1', 'stage-2', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzvAuxOW-AE5_Icrm3h5nCGiH9aiN7S2wwm3e3xNM38uoDs9vcQOMpd5TCDqy90KFupnZNnMBUOi9aaTvnEcSBWaBDKCUlaOp-UqQ-foYS2cbp1kXTQAIWEU3366jXlmdLBwvnrEOzuosxwOpUN0rIixWjBC8o5JzvlfLlGr4vM5LbSkesXlVrVnU1PZkpRK1V9MLlJ02v5sLqVhpD1QVlWH_rdirHydqfeNeHdEfj8seCeEo2gK-p', 'Rebar Foundation Cage', 'High-angle shot of reinforced steel rebar foundation cage with concrete footings on luxury residential building site under morning light.', 1),
('sm-2', 'stage-2', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTzNfb--9X99s-UR-gdIfixiWRGE0cEFpJ57u4lDDGRnJN-Bg5sbDOZQmuED4JdwtMVTw9dpioB0SCelRvunCYEQs8gd0rtx1LGe_Zy3GbRuQXHDF5_TqXBNqZ-STO0VmyxRgfKQZ_bKwGzTqXvXMpL5AkxupinsQoQQJ_cRZQaYNf-2lahaN6Y2yc31fQmNwpMRbtYgyZbk2lrrLFHCvIOHgp6R1XFVn8WTYTUJY-i5A6iuLgTB1G', 'Slab Foundation Pour', 'Concrete mixer pouring slab foundation with vibrator tool running on residential estate ground level with clear blue sky.', 2),
('sm-3', 'stage-2', 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1PdyunTajRKoVKD_f-Pi2ZwHWZ_6fYWnLE4zpzdh86yGhaz0Uld6nRKrr7-0FvWFU2KTpnGD8pRJoa2GHrQO9JAKGRBfC5IVU2HUE-UpU5oA_GVN0G6HpGwNo1elrHXMSQKwSo1EdRU-nKkD8L-tgPCkQdQ9nMWKQRuade5GncpAXnzave7MeXlY-9zro1V-r63eQPrubD3JccbAL8UrPCZuq0g4t6RqdVh2QJPN-e3YDF7TDrkVa', 'Structural Blueprint Review', 'Engineer in white helmet holding architectural blueprint clipboard over cured foundation level with structural markings.', 3),
('sm-4', 'stage-3', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXnaF2W3vBtcMLQt0j-CQeqHglOlYvqbhg2AF0qw5JNSoTaHhFkW3fMe-FT-sSlqEZ_nKTK_JzhhGdaIe97AfVo0WcvuWS-bORPErPeSf_fQf0czFT3Jooynzq58m7HFuP5f3pAtST0vX4gUhowaM0zVmPKjEclDt9XSX8aLCSh5H7wLJHc2VeaWlFYCQBzLpzmeIvto-vgx9QcnguIOCUV6rAeTidb8GdTJZReADbUsk71imSywvP', 'Aerial Drone Slab Scan', 'Aerial drone overview shot capturing first-floor reinforced concrete slab curing under protective burlap sheets on modern villa construction.', 1),
('sm-5', 'stage-3', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBcTnAxa_UifBzquuGhKW87e9IBMkEMGqbNI2mzklIMFpE9xa0DYdIm2gDMeiDfC1KpK3HfZSsCRvz41hAdXzWbqf3Yy9eYGC_orpn7GwLJxpLpdYm-4CM_suqSkFXsYL9Yv6Bi0rXs7O3NUdMJFN4bu4db7fMSGuiVbtUSNe25ZJn3cAc8OMmKNEu_dUhDpXR0-l04YzjLJStC4WCR3p-5BHW4tqBSg-JYhqwGAHEHlbpE52CCVSU', 'Structural Column Framing', 'Close up architectural framing of concrete structural columns and soffit ceiling ready for block installation in natural daylight.', 2),
('sm-6', 'stage-5', 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6kDhgzUWBicrRvumanwoI3Vx8HxDBOgncL8tHXR_lKiC6u1RBqLc1u4Rcbxavqs1b9cTHu6vmDdbgG-Eqaip5ByjAzhKIhR1QkJXZUEUaXzNZsrpSnvvEXKd7DM_ghobvHGooIhbn8cM1M_xIy8QQ9-U-oDGKAXPx6Ob1EriEGq84se7jmS8Q-ljUYKqnGSuqxAjkMtsTF8w4hqmg7aIvno6H57XVfeDKfDnrf9sGFqPqYq1zAUXG', 'Corridor Conduit & Plumbing', 'Interior luxury residential construction corridor with precision orange conduit electrical piping along exposed high ceiling and neat plumbing runs.', 1);

-- Schedule Variances
INSERT OR REPLACE INTO schedule_variances (id, project_id, title, event_date, status, description, sort_order) VALUES
('var-1', 'alex-residence', 'Weather Advisory', 'Aug 22', 'Resolved', 'Monsoon shower halted concrete curing for 6 hours. Zero schedule slippage incurred due to weekend shift recovery.', 1),
('var-2', 'alex-residence', 'Custom Material Transit', 'Jul 14', 'Archived', 'HVAC copper manifold delivery arrived 2 days earlier than estimated.', 2);

-- Permits & Approvals
INSERT OR REPLACE INTO permits (id, project_id, title, subtitle, status, badge_tone, icon, sort_order) VALUES
('perm-1', 'alex-residence', 'Municipal Sanction', 'Doc #M-9921 • Valid till 2028', 'APPROVED', 'tertiary', 'check', 1),
('perm-2', 'alex-residence', 'Structural Safety Certificate', 'Earthquake Zone IV compliant', 'VERIFIED', 'tertiary', 'check', 2),
('perm-3', 'alex-residence', 'Temporary Power Grid', 'Meter #EB-44093-X', 'ACTIVE', 'secondary', 'bolt', 3),
('perm-4', 'alex-residence', 'Borewell & Water Supply', 'Hydro-tested 450 ft depth', 'CONNECTED', 'secondary', 'water_drop', 4);

-- Daily Logs
INSERT OR REPLACE INTO daily_logs (
  id, project_id, log_number, log_date_label, iso_date, status, status_badge,
  stage_label, headline, summary, category_tags, crew_summary, crew_count_badge,
  pm_name, pm_initials, pm_role, pm_note, lead_inspector_label, inspection_passed,
  is_home_featured, home_badge, home_title, home_summary, home_photo_url,
  home_photo_caption, home_photo_alt, home_pm_quote_author, home_pm_quote, sort_order
) VALUES
(
  'log-142', 'alex-residence', 142, 'Today • Log #142', '2026-09-28', 'in_progress', 'In Progress',
  'Electrical Work • First Floor',
  'Electrical conduit installation completed for the first floor. Switchboard installation started.',
  NULL,
  '["work_completed","planned_ahead"]',
  '6 Electricians • 2 Helpers • 1 MEP Supervisor', '9 Checked In',
  'David Vance', 'DV', 'Lead PM',
  '"Structural integrity approved with zero conduit chiseling on shear columns. All floor penetrations sleeve-protected."',
  NULL, 0,
  1, 'Electrical Conduit Phase',
  'First floor conduit piping completed; switchboard wiring underway',
  'High-grade PVC conduits routed through false ceiling corridors and bedroom headwalls. Core cutouts sealed properly per architectural code.',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBAwL_AZAGmwkw55Ydmn8OzHywu9ey83lVxOMjmMjtxMeU9UEwbXDLXW95b9F428kGcsYpAM1i2xcTCA3AzW-CZ3wYfevxeVT0-uD5czW9ODEpAOBYF-9v4jE2zEM5fz3pQwRX_lg2iIt3b1mgfXW9GsG4tJD3M0VCW_s-jvwTxIlo343t3UHkMokaXus1dUKPstdnTafV-LIvw-E9RXs0blQmCAqM_OP_NXCaLjAt8AAts0YU2_f12',
  'Master Suite Level 1 • 11:42 AM',
  'Modern luxury residential construction site interior showing cleanly routed electrical conduit pipes along exposed concrete ceilings and precise switchboard wall chases with bright natural architectural sunlight streaming through large open window apertures',
  'David Vance • Lead Site Engineer',
  '“Verified conduit runs against approved plan rev 3.2. Structural integrity intact. Formal municipal inspection booked for Friday.”',
  1
),
(
  'log-141', 'alex-residence', 141, 'Yesterday • 27 Sept', '2026-09-27', 'completed', 'Completed',
  'Plumbing Rough-In • Primary Wet Walls',
  'Hydrostatic pressure testing of bathroom drainage stacks passed at 10 bar for 4 hours.',
  'No drop in gauge pressure detected. Inspector sign-off secured for master suite and guest powder rooms.',
  '["work_completed","inspector_signoff"]',
  NULL, NULL,
  NULL, NULL, NULL, NULL,
  'Lead Plumber: Marcus Cole', 1,
  0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 2
),
(
  'log-140', 'alex-residence', 140, '26 Sept 2026', '2026-09-26', 'completed', 'Completed',
  'HVAC Mechanical Rough-In',
  'HVAC ducting installed in ground floor living area.',
  'Acoustic insulation wrapping fully placed over central air ducts before false ceiling framing commences.',
  '["work_completed","inspector_signoff"]',
  '4 Technicians on site', NULL,
  NULL, NULL, NULL, NULL,
  'Sign-Off Arch', 1,
  0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 3
);

-- Daily Log Tasks
INSERT OR REPLACE INTO daily_log_tasks (id, daily_log_id, kind, description, sort_order) VALUES
('dlt-1', 'log-142', 'completed', '180m fire-retardant conduits laid across living, kitchen & master suite.', 1),
('dlt-2', 'log-142', 'completed', 'Metal gang boxes recessed into masonry walls flush with plaster depth gauge.', 2),
('dlt-3', 'log-142', 'completed', 'Earthing pit resistance verified by MEP engineer at optimal 1.2 ohms.', 3),
('dlt-4', 'log-142', 'planned', 'Pulling wire looms for living room lighting circuits & smart home bus.', 1),
('dlt-5', 'log-142', 'planned', 'Copper piping rough-in and fixture layout in master ensuite bathroom.', 2);

-- Daily Log Photos
INSERT OR REPLACE INTO daily_log_photos (id, daily_log_id, image_url, label, alt_text, aspect, sort_order) VALUES
('dlp-1', 'log-142', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgcsuaj3Oa3IXkJHE7tTIHImwu-fYN2C8CsKQzMYrbox1dl6ddncJnRLRKbEcvO1lwAhFaR-3-y1BR5V6_eYM9Vs0N-V1-Q6-Qp0wjiSiMmPXBZwmSbUbrap4tIvRk7Go6eZCab8CKV2Jbb6X-B_QFM4Rua9gUamOkQEK15WUhvg3ofzmWCW936QJfjgoAp-oXg02xSEuUcmImPIHTB7xfdIkjugaksuAwlR6cBLc-yCHW37W6AczJ', 'Conduit Box', 'High angle architectural view of recessed metal electrical conduit box neatly mounted into exposed brick wall inside a luxury residential build, crisp slate grey architectural lighting, precise craftsmanship', 'square', 1),
('dlp-2', 'log-142', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfsrod5oxkbJNZ5K9QMKx-IRafjRFIyU_1_ccrRx6tP1tme9ZrLo6UR9TNBBk87jrX53sHvKHcpn3isngbfI0BoDRRXGAFgO6Koe_qFhRBycylg5Dkg7MpXpKpTFsy2ZqG_5LJHYsedbBScqgDghhOQQelg44swKX2q7KcnQXsmEqsH-yVo-1V_xsZsIWSd1N_mf5shReDMOP7KHozq9esN5QVUI-sAv7flsAPZJBLa6-H4VFVnhar', 'Ceiling Runs', 'Precision electrical conduit pipe runs traversing exposed concrete ceiling joists in a high-end modern custom home construction site, clean parallel layout, clean industrial aesthetic with blue tape markers', 'square', 2),
('dlp-3', 'log-142', 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7GI4nMIIEzAHXlFg4zTBSkvzywWaFqUN77NUuuGokSdmZlDn96e6P8Nvq_5b_SHr0x8FpLCACXaY_StzHRbx5L5YBgOjRkr1s8olpeebf10jurin_n_KdFrGq-509GdMTRZaNKkiKWVdccR6G16cgFupZvNDU7WNqP5z86MbRzfU75Xaq7nXS2ctACX0JCGlLptaGMZsn4xbSdbdbbmRFEs6JgBPdoJ7s_BQ0h7ct_oeUwv4WV40u', 'Main Panel', 'Main electrical distribution breaker panel during rough-in stage with tidy bundled wires and safety lockout tag in a luxury residence, clean neutral tones and professional MEP setup', 'square', 3),
('dlp-4', 'log-141', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHhmHzy8_kDZ6qGMgXkYJP2Z_bPGqf5De8D9qMeKjzoOg3-EcUv9wC2JAquTPQKJiXz5CfnJpA-WUkaIHC6vYJc1f2dvwZjMe_5hWR3K8qRn86rW9T7Xp-V94AvYKZlNo7GdJF-4NHyE_z9ADR2WK1xFL-GuLcSeOhff4T0aKdWMOm5u1hBGmTL14Y3cenF1Bo_UhQRcg90rWp6lZbjxtwJQjfWB6Uf0tWutN-grSh2giVO6F6jT8S', 'Pressure Gauge (10 Bar)', 'Close up architectural capture of hydraulic pressure testing gauge attached to domestic plumbing rough-in pipe, clear glass dial showing stable reading at 10 bar in luxury home construction, soft natural lighting', 'video', 1),
('dlp-5', 'log-141', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJtodliaogmmd8K-XfDg269SIho0-9SRzg1GmW78Bi_NHOrjQcrVc8sFjWo969BltkZEcDaK69oiKBwl5vjiLmEQeZSb7K1voLF87l6gT0SdZ9bS25v7rBQO_oKvx-0_3vEm--GNzEE9O9ofjTIunzqxxYJXHzibbIcE8KQ10wdHXj8Y-T6kEuJRvayf4ZZLOa_5HgXUFAY0CCia7GP_92JY5A7f-opgWMb8e3QHd60q2tTZ_qMdOU', 'CPVC Stack Joints', 'High-end CPVC clean water supply pipe joins and manifold lines neatly fastened to wall studs inside master bath under construction, clean architectural construction detailing', 'video', 2);

-- Home Actionable Alerts
INSERT OR REPLACE INTO home_actions (
  id, project_id, category_label, due_label, title, description, icon, tone,
  primary_cta, primary_route, secondary_cta, status, sort_order
) VALUES
(
  'act-1', 'alex-residence', 'Decision Required', 'Due 2 Oct',
  'Bathroom Sanitary Fittings Approval',
  '3 Master & Guest fittings selections pending your review to avoid plumbing installation delays.',
  'shower', 'warning', 'Select Fittings', '/materialselections', 'Ask Architect', 'pending', 1
),
(
  'act-2', 'alex-residence', 'Site Walkthrough', 'This Week',
  'Electrical Rough-in Walkthrough',
  'Thursday, 10:00 AM on site with Project Manager Mark Davies. Join in-person or via live video stream.',
  'engineering', 'info', 'Confirm Video', NULL, 'Reschedule', 'pending', 2
);

-- Gallery Before/After Comparison
INSERT OR REPLACE INTO gallery_comparisons (
  id, project_id, title, badge_primary, badge_secondary,
  before_image_url, before_label, before_alt,
  after_image_url, after_label, after_alt
) VALUES (
  'cmp-1', 'alex-residence',
  'Living Pavilion & Double Height Deck',
  'Interactive Spec', '7 months progress',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBI6BiQGsVZBYqoiSOXel3v-wlYThIZPGmv6YlbN4l2qBkVJqxRJlXU2d4hqwMTGC392NK-iQ81cjrrEtWCGXALBJX0sWnbEAbGBEHnZfuiC-om83DFakRyxkpCK8KlLn9C1IhaybmfMeMMYV_1ojhZviTxDbhYLQglrjGn_OzvxNuKZcx-eRWfwWkNVuvbbJjv6OE67351tsPDLDzQk5DDUDr9DPtOYWFeyOaWne4TmzKSzF94q2nV',
  'FEB 2026 • Raw Excavation',
  'Deep trench residential earth excavation foundation site with steel rebar cages, concrete pour footings, raw earth soil, heavy machinery tracks, overcast natural light, architectural civil phase',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD-PmBt6q1IsrlWILJMJw9cu5_CwIwOs7WmFA3LavnR8dvpIQDY550tGzqfYYCN9_TqfUIO0i6xFcw6Bvq31VPbyGaK02Ifz6F4TVyzBV63CKMzD7bdXcAQ_snU8L7Fsb_wrBxCDk5I9lGtcHdQG0nVZkAXvPRLZNMmHJ5Mik8ebH_Vt3P5LU8eA4wsqe9UR4ZTRU1zDF1lI7u2PgSrD46fBxWxaOMc1GJh7hliEruGl7IemcYTi2pX',
  'TODAY • Framed & Glazing Prep',
  'High-end modern architectural residence under construction, concrete cantilever framed structure, double-height ceiling beams, expansive architectural glass window openings, morning sunlight cast over concrete deck, architectural elegance'
);

-- Gallery Media (SiteProgressGallery + HomeDashboard Carousel)
INSERT OR REPLACE INTO gallery_media (
  id, project_id, title, category, media_type, duration_label, badge_label, badge_tone,
  capture_date, camera_meta, zone_label, image_url, alt_text, likes_count, comments_count,
  is_featured_home, home_subtitle, sort_order
) VALUES
(
  'gm-1', 'alex-residence', 'Conduit piping inspection', 'Electrical', 'video', '0:42', NULL, NULL,
  '28 Sept 2026', 'ISO 400', 'Grid B4 • PM Check',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAoLDCwv3CxqJckJpj7815NHyni1-OVZCZcdxOxNomx5z1nC5Pxf4WB4zPxsrX7zjpx3Pn4u6dOOy1ZwHSqypjw-COYWIvuW5NxFU0s_3lwZttcwnrX0TOdL75zmCym-t3drUx4k4YI-1JH_TmXPeKUY9GvGXACcs9pn9j0g20nA5dMWADhvVlLsYhWjrKnoG5TBBJu_N5uF0FREJDRWcNkTQC9cqlmOiZzeFubuFd49lFFZsicBr-0',
  'Close-up architectural photograph of electrical conduit piping running through commercial-grade wood framing and light steel studs, neat installation, warm inspection work light',
  3, 1, 0, NULL, 1
),
(
  'gm-2', 'alex-residence', 'Master bedroom electrical drop', 'Rough-In', 'photo', NULL, 'Raw', 'neutral',
  '28 Sept 2026', '24mm f/2.8', 'Suite 101',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAFQ-nPpe4yg1fX9w6GT7rrW42rcs_Qbo-eTRVcvK-OR0xAf8mzcuxrpZv0uTEi4qDzDfk9suhMhofXtI5SsHouRckENdetbfRORLVuY011nlTdakh1M9Eal2epqB620uT-HsohIaBsupOU8Z0rYvpIN2otkiW3XSYKNhJhaomjghbmgqGN6-Wz1M03Ddby0CULXJ98HdLgtWvzEOT0tlVNEBhXdRX594vVAJjdoO7oD4XF0gU4vvjo',
  'Master bedroom high-ceiling room framed in timber with electrical drop wires accurately measured and bundled at bedside junction points, natural daylight pouring in through balcony door opening',
  6, 4, 0, NULL, 2
),
(
  'gm-3', 'alex-residence', 'HVAC ducting in plenum', 'HVAC', 'photo', NULL, 'HDR', 'neutral',
  '27 Sept 2026', '35mm f/4', 'L2 Central',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuClGwld2yvnEtjQh_NMvPx_gJbv9H2y0PlGb1rVCgrqxi8sI204_O582R2wBbYRujAolJl1cXfs27yK6dc3Z8r3MFPo7HInEfhWhH-GrnsUa1EVeEdib4fNE-rkYAWcP_vXLLbvYxKwCqdQC1FlU5g405oXvziTQRj0lFgoEcq8fJNY13oF3LS8L6Cgv1Q3S6lvKM1oR7JfPzrsyFdnEHzZ22JcrKTRKJleUfA8mdayj8k3BnCyug9O',
  'Architectural ceiling plenum showing high-efficiency rigid HVAC galvanized spiral ductwork and acoustic dampers suspended with seismic aircraft cable, industrial clean finish',
  2, 0, 0, NULL, 3
),
(
  'gm-4', 'alex-residence', 'Kitchen gas pressure gauge', 'Plumbing', 'photo', NULL, 'Passed', 'verified',
  '26 Sept 2026', '50mm f/1.8', 'Chef Kitchen',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAYxEr4JSmGyXsBwnl-I8Jvp7g313NcA5uPw9CP496Em6QwBaVJ8Ehwf4NZgi4tvUHlqjoZbvsKqUW8kPMB_gaFsn2761yfWdna2PRPbDVUQMnXAL6kzd3tNaiQ8-Ee8XAU2S8KXiorAPImdRjnAvNl0A0c6VrSpGmNcjggZxldsGdGD25yl5XEleacgD9fhLHbvWsLdIG8ou_hL_AqrxpXpqtuSIiAXqBG8YLCdqTBLglB7hlxQDfr',
  'Macro close-up of shiny polished copper gas supply lines with a brass pressure test gauge displaying 15 PSI steady reading, safety inspection tag attached, modern kitchen utility rough-in',
  5, 2, 0, NULL, 4
),
(
  'gm-5', 'alex-residence', 'Facade water repellent', 'Facade', 'video', '1:15', NULL, NULL,
  '25 Sept 2026', '4K 60fps', 'North Elevation',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCQHgyRt_EpPkcTb5Wonb5mNFHFx_MhzB_EYcXQQzn_vjOTkluF5tQci-6cVMlS8MiRl-AYm5MBHlnjm5lsMu_S7rROEarEGMbDYbU-IvFwLdZXGEeNp70GUzW1kNWDYhrMpROyT3Rgs07fGfZGg-_SkketEX2OM9iFzslDB6BWZsxkUcH658oMLGccztfZuoU9p9ksDe2ZS9ux-wbqcZi9cPCNEiTcld5qMFVVwLtYhH1V21ilHVHZ',
  'Worker in protective gear applying silane siloxane water-repellent sealer onto handmade textured architectural clinker brick facade from scaffolding, crisp afternoon lighting',
  8, 3, 0, NULL, 5
),
(
  'gm-6', 'alex-residence', 'Terrace parapet membrane', 'Roofing', 'photo', NULL, 'Spec', 'neutral',
  '24 Sept 2026', '28mm f/3.5', 'L1 Terrace Deck',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB1fwtkvyMlwfJ-kgQxrQhJwYcNtfJMIa6oi2VrEcgXRWE6Kd_n6OgIhpIMYiyao6enUawfMTxFRPOeGmoc9Epu76bR-s9ihymy1nR7Av1uqU3lSq3Wq7Js_vIhnQKyE5XolMt2_qwB4I6aD9DeQkhq9bj_aFfmzb43d65emsGHq-Z_sS6Y3LnyHhCZXbrd7cxHP6Fci_fo0wIHW7zlm7-yZGbt7FX785ozFwStLHC6BAxWajkPUPB4',
  'Seamless black liquid membrane elastomeric waterproofing applied onto rooftop terrace parapet wall and drainage scuppers, pristine technical application, blue sky background',
  4, 1, 0, NULL, 6
),
-- HomeDashboard Carousel Photos
(
  'gm-home-1', 'alex-residence', 'Conduit Junctions', 'Electrical', 'photo', NULL, NULL, NULL,
  '28 Sept 2026', '24mm', 'Master Suite',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBd8Ykr3-E8J0yaA55uOmtqOlqfXdqcqHVOvTxkRELn5RhVj1yTiRav6Jkq4LYl3mvEcyRvK2gpIDuR8hqJftThbiM26WdGWivDbYF2gtW3d_lAKE-6ticayUXMGKxgTFwv6q_RRjvcfIuzzqSaueGYXMZW_AhbXbmoWhid7j4y07HYIPHKaJsw5jpdCVhuDTQ27FkXxSzlgESdN9mdIe5spMDHTOWMzXiH8t3dg5Rj3moi7jzqUZOJ',
  'Sharp high angle view of electrical conduit lines, metal junction boxes, and cable sleeves precisely embedded in fresh brickwork of an upscale modern villa under warm interior worklights',
  0, 0, 1, 'Today • 09:30 AM', 7
),
(
  'gm-home-2', 'alex-residence', 'Second Floor Walls', 'Brickwork', 'photo', NULL, NULL, NULL,
  '24 Sept 2026', '28mm', 'Second Floor',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDjU4teiPFz84E4PeGXX0Bl-kVYvirWrsDQs3EIUYLL-IlzzPQFBY8C63BqkKydFk_0S_uwvi8gaFUaDlJD8jxW4QJV9gq3gLwKV44-QsvnvFkIH7cgQt-Q9yS9xggJTyGf6e6P8ujZbtVYIPNZRWWKT5-NXOagQfYwwYTgH5-ZQpwIBwvIP9Ny0Q2je6gWS6cfI0SY2aGB5LRB8L7HQdsH8q5OgsEAIyCHwsvrY0yOqy3PvDVZ9eQX',
  'High quality architectural photograph of red brickwork masonry walls and finished lintel beams on the second story of a contemporary luxury residential home under clear sunny blue sky',
  0, 0, 1, '24 Sept • Verified', 8
),
(
  'gm-home-3', 'alex-residence', 'RCC Slab Casting', 'Structure', 'photo', NULL, NULL, NULL,
  '18 Sept 2026', '24mm', 'First Floor Slab',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDf7A0jnPcdjPDhVfoROLHTeVs7gZKRsxJpsuDFbHtvMd5dR5EdHiBIk3WmupRVmSoFzPCfeGBpzFBcPBEzZGJT0_ME_1Cd6EHFH0V2JeQRr9zckw1tJO-6tNnIWvRbrTirn5osJNyqinDD8iOw2IvFQ0odr4pqEDBRUyAT-AaByXFRVmUaKmvtVCU47V-LDRy2H6CsBEqriQdDraeDABJYbk1Cb_gYdu9idoL2rpoPFasaJYw_icMS',
  'Cured reinforced concrete column and slab framework of an architectural modern house showing clean formwork lines and post-tensioned beam geometry',
  0, 0, 1, '18 Sept • Lab Tested', 9
),
(
  'gm-home-4', 'alex-residence', 'Raft Footing Sign-off', 'Foundation', 'photo', NULL, NULL, NULL,
  '12 Aug 2026', '24mm', 'Foundation',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuADd7J_PUyg0KC9VPe2CaHwpWkv4FFODLpuIVbezBK_xYKwK4LY08jxa9rkGFZVgYGN0Yj9ZRZv94lYXkH522bNvg1sc00Ss2hx_j6iQX6rvJcVm0JKmk00JTsMu3y603rT8HOhCj6etf5Yw1c5CJhb5efXQLNv8O3AiYvzyApQfEECn0fWjM3D9nsyzUEJhADSPVnvgaL4z_TzAHHt3vk-65PMxbU-8DS6UacdorgYAt1F6g8aEptb',
  'Massive foundation footing concrete pour and steel rebar grid structure on construction site ground with water barrier membrane',
  0, 0, 1, '12 Aug • Approved', 10
);

-- Document Folders
INSERT OR REPLACE INTO document_folders (id, project_id, slug, name, description, icon, file_count, sort_order) VALUES
('fld-contracts', 'alex-residence', 'contracts', 'Contract & Agreements', 'Escrow deed, main builder contract', 'gavel', 3, 1),
('fld-arch', 'alex-residence', 'architectural', 'Architectural Plans', '2D layouts, structural elevations', 'floor_lamp', 8, 2),
('fld-mep', 'alex-residence', 'mep', 'Structural & MEP', 'Beam layout, single-line, plumbing riser', 'engineering', 9, 3),
('fld-permits', 'alex-residence', 'permits', 'Permits & NOCs', 'Fire NOC, sanction blueprints', 'policy', 4, 4),
('fld-invoices', 'alex-residence', 'invoices', 'Invoices & Draws', 'GST invoices, milestone vouchers', 'receipt_long', 6, 5),
('fld-warranty', 'alex-residence', 'warranty', 'Warranty & Guarantees', 'Waterproofing 10yr, glazing bonds', 'verified_user', 4, 6);

-- Documents
INSERT OR REPLACE INTO documents (
  id, project_id, folder_id, title, file_type, file_date, file_size_label,
  status_badge, status_tone, meta_note, r2_key, external_url, icon, is_recent, sort_order
) VALUES
(
  'doc-1', 'alex-residence', 'fld-mep',
  'Electrical Conduit Layout - Revision 3.2', 'PDF', '26 Sept 2026', '8.4 MB',
  'MEP Approved', 'secondary', '• Lead Eng. Signoff',
  'vault/alex-residence/electrical-conduit-rev-3.2.pdf', NULL, 'description', 1, 1
),
(
  'doc-2', 'alex-residence', 'fld-invoices',
  'Tax Invoice #INV-2026-004 (Slab Phase)', 'PDF', '20 Apr 2026', '1.2 MB',
  'Settled', 'tertiary', '• Escrow Cleared',
  'vault/alex-residence/tax-invoice-inv-2026-004.pdf', NULL, 'receipt', 1, 2
),
(
  'doc-3', 'alex-residence', 'fld-mep',
  'Plumbing Isometrics & Sanitary Schematics', 'DWG', '15 Aug 2026', '14.1 MB',
  'Archived Revision', 'neutral', '• BIM Level 2',
  'vault/alex-residence/plumbing-isometrics-sanitary.dwg', NULL, 'architecture', 1, 3
),
(
  'doc-4', 'alex-residence', 'fld-contracts',
  'Main Construction & Escrow Deed (Alex Residence)', 'PDF', '12 Jan 2026', '4.6 MB',
  'Executed', 'tertiary', '• Axis Trustee Sealed',
  'vault/alex-residence/escrow-deed-main-contract.pdf', NULL, 'gavel', 0, 4
),
(
  'doc-5', 'alex-residence', 'fld-permits',
  'Municipal Building Sanction #M-9921', 'PDF', '28 Jan 2026', '6.8 MB',
  'APPROVED', 'tertiary', '• Valid till 2028',
  'vault/alex-residence/municipal-sanction-m9921.pdf', NULL, 'policy', 0, 5
),
(
  'doc-6', 'alex-residence', 'fld-arch',
  'Ground Level Structural Beam Grid (v3.2)', 'DWG', '10 Mar 2026', '11.3 MB',
  'Current Issue', 'secondary', '• CAD/BIM Verified',
  'vault/alex-residence/ground-beam-grid-v3.2.dwg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBkc2JIKYeV901GwJGf3biBvANNCiY_ks1G4Y4RW7VjzXBOirTJw6UkE6WthcDn4ypxfUFz3sKoTYRB5qQ7jcJJC9DbLLreZKhU19WuytmTNXPIEumSCJi9TBbCHByuQLiBh7Q7Hbh0fOrcJ7Cn1oCAjv1XL4XR6zOdeqX21d5pPxAVx5YFf0y950TFG4CP_1wuh_S8dgxs4tyWD_AVzBsZG82jsam3Wz2qeTHFcAEuEZ0nzGAeuK_u',
  'layers', 0, 6
),
(
  'doc-7', 'alex-residence', 'fld-warranty',
  'Elastomeric Terrace Waterproofing 10-Yr Bond', 'PDF', '24 Sept 2026', '2.1 MB',
  'Certified', 'secondary', '• Batch Warranty Sealed',
  'vault/alex-residence/waterproofing-10yr-bond.pdf', NULL, 'verified_user', 0, 7
);

-- Payment Draws (8 tranches total = ₹46,00,000)
INSERT OR REPLACE INTO payment_draws (
  id, project_id, draw_number, title, short_title, amount_inr, display_amount_override,
  status, status_badge, subtitle, due_date_label, cleared_date_label, verification_note, is_active_draw, sort_order
) VALUES
(
  'draw-1', 'alex-residence', 1, 'Draw #1: Booking Advance', 'Booking Advance',
  500000, NULL, 'paid', 'Paid', 'Cleared 15 Jan 2026 • RTGS Transfer',
  NULL, '15 Jan 2026', NULL, 0, 1
),
(
  'draw-2', 'alex-residence', 2, 'Draw #2: Foundation Pouring', 'Foundation Pouring',
  750000, NULL, 'paid', 'Paid', 'Cleared 14 Feb 2026 • Escrow Release',
  NULL, '14 Feb 2026', NULL, 0, 2
),
(
  'draw-3', 'alex-residence', 3, 'Draw #3: RCC Slab Cast', 'RCC Slab Cast',
  600000, NULL, 'paid', 'Paid', 'Cleared 20 Apr 2026 • Quality Approved',
  NULL, '20 Apr 2026', NULL, 0, 3
),
(
  'draw-4', 'alex-residence', 4, 'Draw #4: Superstructure Masonry', 'Superstructure Masonry',
  0, '₹0*', 'paid', 'Paid', 'Cleared 18 Jun 2026 • Verified',
  NULL, '18 Jun 2026', 'Folded in D3', 0, 4
),
(
  'draw-5', 'alex-residence', 5, 'Draw #5: Electrical & Plumbing', 'Electrical & Plumbing Stage',
  750000, NULL, 'pending', 'Action Needed', 'Due 10 Oct 2026 • Awaiting Approval',
  'Due in 12 Days (10 Oct 2026)', NULL,
  'Certified by Lead Architect R. Sen (COA #29401) & 3rd-party audit report sealed.', 1, 5
),
(
  'draw-6', 'alex-residence', 6, 'Draw #6: Flooring & Italian Tiling', 'Flooring & Italian Tiling',
  600000, NULL, 'scheduled', 'Scheduled', 'Estimated Nov 2026',
  'Nov 2026', NULL, NULL, 0, 6
),
(
  'draw-7', 'alex-residence', 7, 'Draw #7: Painting & Architectural Fixtures', 'Painting & Architectural Fixtures',
  500000, NULL, 'scheduled', 'Scheduled', 'Estimated Dec 2026',
  'Dec 2026', NULL, NULL, 0, 7
),
(
  'draw-8', 'alex-residence', 8, 'Draw #8: Final Handover Retention (5%)', 'Final Handover Retention (5%)',
  200000, NULL, 'retention', 'Retention', 'Estimated Dec 2026 • Post Snagging',
  'Dec 2026', NULL, NULL, 0, 8
);

-- Material Categories
INSERT OR REPLACE INTO material_categories (id, project_id, slug, name, sort_order) VALUES
('mc-1', 'alex-residence', 'bathroom', 'Bathroom Fittings', 1),
('mc-2', 'alex-residence', 'flooring', 'Flooring & Tiles', 2),
('mc-3', 'alex-residence', 'kitchen', 'Kitchen & Joinery', 3),
('mc-4', 'alex-residence', 'doors', 'Doors & Windows', 4),
('mc-5', 'alex-residence', 'lighting', 'Lighting & Electrical', 5),
('mc-6', 'alex-residence', 'exterior', 'Exterior Finishes', 6);

-- Materials
INSERT OR REPLACE INTO materials (
  id, project_id, category_slug, location_tag, title, spec_subtitle, finish_label,
  finish_swatch_class, image_url, image_badge, allowance_label_key, allowance_value,
  line_item_label_key, line_item_value, line_item_tone, status, approved_date_label,
  production_stage_label, alternative_requested, sort_order
) VALUES
(
  'mat-1', 'alex-residence', 'bathroom', 'Ensuite Master',
  'Master Ensuite Shower Mixer Set', 'Grohe SmartControl Concealed',
  'Brushed Hard Graphite', 'bg-on-primary-fixed',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBgTCuozkVYd92DYOuKxH3wJDk9O1ZxF3btCtDyzjLqyUG5f9WSWv4Qv1YBrQ798P3sp5sEWQcgINufqu5mDugNsKAQzJSh2QjB0EOZUjwfETLClpP0hEyGuescpT4ZDjFYp6eMn0sV3ck0oudlpRjLx8-dRc3zH3VtUh7mhhiFGC3kcPjE0EXs6txPCmXNZ2tPe2T-72HHgNjKIf2aqdF83Yei4yJ99gS-JKdvN6YtGo-rt4j6dU06',
  '3D / Spec', 'Allowance Spec', 'Included in Contract Grade A',
  'Line Item Value', '₹42,500 / set (No extra cost)', 'secondary',
  'pending', NULL, NULL, 0, 1
),
(
  'mat-2', 'alex-residence', 'flooring', 'Ground Floor',
  'Living & Dining Italian Marble', 'Bottochino Classico 18mm Bookmatched',
  'Fine Crystalline Calcite', 'bg-surface-container-highest',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCT9QXyMe-M0DUVAP-EtpsOuA2B3Bj3ldKiR02EMAmU-alh3zKP1ELZlJxPYK_ugj_l-1QBREUsRiGQhETPLyGHc6jqoD3Iys-X8ShMEZG8srNrbYxsroAfDr5Aeo4qKsKCl5chF4OuEyftDriLiawK_RBFKjj9ht4wsNn4PYO3h-zqtutEvnZ5HkN6fmUZzwVAI_kXuBisKUzJXyC2knanYZuxBj-fbpzti-3xdXr9ra0wBLjDxDA4',
  'Lot #409', 'Batch Coverage', '1,420 sq.ft (Living + Dining)',
  'Budget Variance', '+₹35/sq.ft over baseline', 'error',
  'pending', NULL, NULL, 0, 2
),
(
  'mat-3', 'alex-residence', 'doors', 'Courtyard Elevation',
  'Aluminium Glazing System', 'Schüco ASE 60 Sliding • Matt Anodized Black',
  'Matt Anodized Black', 'bg-on-primary-fixed',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDYRUX1aoltWruRFFPDzbOrghZC6yedLPeQA0vai-vu3S2UiMqPv6Ne85AE5aiMUYQ8Tej1qlNKhYHeLaZ8Felmx67mKbeFSU7WllvJcN1CmXBiEMluUuszvkr37c2MhnP3erHUOSAP5Nab_HgVVlC8oPfJ9ntCevSeZcy1ID2eo4q4m75qwCNYz1MwbD_mqIslZVcv3RP6yuUCBWkvvcZOr3KFTPlepgmQp6VWwo9AJoAB5Aj8LwvT',
  NULL, NULL, NULL, NULL, NULL, 'secondary',
  'approved', '12 Aug', 'In Production', 0, 3
),
(
  'mat-4', 'alex-residence', 'kitchen', 'Central Atrium',
  'Hardwood Staircase Treads', 'Smoked Oak Solid Wood • Satin Polyurethane',
  'Smoked Oak Satin', 'bg-on-primary-fixed',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBMchvTHNbu_0Oeb9VBkqgS4l60x5lLBFblLemjvJ_ZQS_CIXzusJST2rLGb7zgHFMMrRhfGltrcG2vusW7Xouh-g5xCbpoUxrQH8swy3KHtX9HVzomFajcsI_yGkVjzVIfU7IAOMGslP5GRztq4KS74dN4RSBo78GwqJgxt-6qWq40LUR_uXoDeG3FnMvfBzsdyMqtJnk0WYRSQHNCr79C7pEUpDZCjhq2pwTORr7ApSKpgXJKvwau',
  NULL, NULL, NULL, NULL, NULL, 'secondary',
  'approved', '20 Aug', 'Fabrication', 0, 4
);

-- Material Procurement Deadlines
INSERT OR REPLACE INTO material_deadlines (
  id, project_id, title, subtitle, due_label, season_label, icon, is_urgent, sort_order
) VALUES
(
  'md-1', 'alex-residence', 'Interior Wall Paint Palette',
  'Lime wash & low-VOC chalky emulsion', 'Due 18 Oct', '2026 Season', 'format_paint', 1, 1
),
(
  'md-2', 'alex-residence', 'Kitchen Cabinets & Quartz',
  'Fluted veneer & Silestone 20mm tops', 'Due 25 Oct', '2026 Season', 'countertops', 0, 2
);
