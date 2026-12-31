ALTER TABLE school_talk_requests
  DROP CONSTRAINT school_talk_requests_status_check,
  ADD COLUMN admin_review_note TEXT,
  ADD CONSTRAINT school_talk_requests_status_check
    CHECK (status IN ('received', 'reviewing', 'info_requested', 'accepted', 'rejected', 'completed', 'cancelled')),
  ADD CONSTRAINT school_talk_requests_info_note_check
    CHECK (status <> 'info_requested' OR COALESCE(length(btrim(admin_review_note)), 0) > 0);

ALTER TABLE exhibitor_projects
  DROP CONSTRAINT exhibitor_projects_status_check,
  ADD COLUMN admin_review_note TEXT,
  ADD CONSTRAINT exhibitor_projects_status_check
    CHECK (status IN ('received', 'reviewing', 'info_requested', 'accepted', 'rejected', 'withdrawn')),
  ADD CONSTRAINT exhibitor_projects_info_note_check
    CHECK (status <> 'info_requested' OR COALESCE(length(btrim(admin_review_note)), 0) > 0);
