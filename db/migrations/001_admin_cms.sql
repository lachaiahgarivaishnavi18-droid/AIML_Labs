CREATE SCHEMA IF NOT EXISTS aiml_cms;

CREATE TABLE aiml_cms.admin_users (
  id uuid PRIMARY KEY,
  email text UNIQUE NOT NULL CHECK (email = lower(email)),
  password_hash text NOT NULL,
  role text NOT NULL CHECK (role IN ('admin', 'editor', 'staff')),
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE aiml_cms.sessions (
  token_hash bytea PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES aiml_cms.admin_users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
CREATE INDEX sessions_user ON aiml_cms.sessions(user_id);
CREATE INDEX sessions_expires ON aiml_cms.sessions(expires_at);

CREATE TABLE aiml_cms.login_limits (
  key text PRIMARY KEY,
  attempts integer NOT NULL,
  expires_at timestamptz NOT NULL
);
CREATE INDEX login_limit_expiry ON aiml_cms.login_limits(expires_at);

CREATE TABLE aiml_cms.media (
  id uuid PRIMARY KEY,
  label text NOT NULL,
  data bytea NOT NULL CHECK (octet_length(data) BETWEEN 1 AND 3145728),
  created_by uuid REFERENCES aiml_cms.admin_users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE aiml_cms.categories (
  id uuid PRIMARY KEY,
  kind text NOT NULL CHECK (kind IN ('projects','services','blog','industries','training','internships','careers')),
  name text NOT NULL,
  UNIQUE (kind, name),
  UNIQUE (kind, id)
);

CREATE TABLE aiml_cms.content (
  id uuid PRIMARY KEY,
  kind text NOT NULL CHECK (kind IN ('projects','services','blog','industries','training','internships','careers')),
  slug text NOT NULL CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  draft jsonb NOT NULL,
  draft_category uuid,
  draft_media uuid REFERENCES aiml_cms.media(id),
  published jsonb,
  published_category uuid,
  published_media uuid REFERENCES aiml_cms.media(id),
  published_at timestamptz,
  hidden boolean NOT NULL DEFAULT false,
  deleted boolean NOT NULL DEFAULT false,
  version integer NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (kind, draft_category) REFERENCES aiml_cms.categories(kind,id),
  FOREIGN KEY (kind, published_category) REFERENCES aiml_cms.categories(kind,id),
  UNIQUE (kind, slug)
);
CREATE INDEX cms_content_live ON aiml_cms.content(kind, published_at DESC) WHERE published IS NOT NULL AND NOT hidden AND NOT deleted;

CREATE TABLE aiml_cms.enquiries (
  id uuid PRIMARY KEY,
  kind text NOT NULL,
  idempotency_key uuid NOT NULL,
  fingerprint bytea NOT NULL,
  sender_name text NOT NULL,
  sender_email text NOT NULL,
  details jsonb NOT NULL,
  attachment_in_email boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'New' CHECK (status IN ('New','In Progress','Contacted','Closed')),
  delivery text NOT NULL DEFAULT 'pending' CHECK (delivery IN ('pending','failed','sent')),
  version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (kind, idempotency_key)
);
CREATE INDEX enquiry_recent ON aiml_cms.enquiries(created_at DESC);
CREATE INDEX enquiry_status_kind ON aiml_cms.enquiries(status,kind);

CREATE TABLE aiml_cms.enquiry_notes (
  id uuid PRIMARY KEY,
  enquiry_id uuid NOT NULL REFERENCES aiml_cms.enquiries(id) ON DELETE CASCADE,
  author_id uuid REFERENCES aiml_cms.admin_users(id) ON DELETE SET NULL,
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX notes_enquiry ON aiml_cms.enquiry_notes(enquiry_id, created_at DESC);

CREATE TABLE aiml_cms.audit (
  sequence bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id uuid REFERENCES aiml_cms.admin_users(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity text NOT NULL,
  target_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
