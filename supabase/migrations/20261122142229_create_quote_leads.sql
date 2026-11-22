/*
# Create quote_leads table for HNS Engineering quote requests

1. New Tables
- `quote_leads`
  - `id` (uuid, primary key, auto-generated)
  - `project_type` (text, not null) — selected service category
  - `municipality` (text, not null) — city in the GTA
  - `target_start` (text, nullable) — target start date
  - `file_name` (text, nullable) — name of uploaded reference file (metadata only)
  - `name` (text, not null) — contact name
  - `phone` (text, not null) — contact phone
  - `email` (text, not null) — contact email
  - `source_url` (text, nullable) — page URL the lead came from
  - `created_at` (timestamptz, default now)
2. Security
- Enable RLS on `quote_leads`.
- This is a public lead-capture form with no sign-in: grant and allow INSERT only
  to `anon` and `authenticated`. No SELECT policy means stored leads cannot be
  read back through the public API — only inserted.
3. Notes
- Leads are intended to be read by the HNS intake team via the Supabase dashboard
  (service role), not by the public site.
*/

CREATE TABLE IF NOT EXISTS quote_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_type text NOT NULL,
  municipality text NOT NULL,
  target_start text,
  file_name text,
  name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  source_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE quote_leads ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON quote_leads TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_quote_leads" ON quote_leads;
CREATE POLICY "anon_insert_quote_leads"
ON quote_leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);
