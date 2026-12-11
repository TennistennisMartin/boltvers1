/*
# Create contact_requests table (single-tenant, no auth)

1. New Tables
- `contact_requests`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - name of the person asking for a tennis lesson
  - `email` (text, not null) - reply address
  - `message` (text, not null) - the request text
  - `created_at` (timestamptz, default now)
2. Security
- Enable RLS on `contact_requests`.
- Grant INSERT to `anon` + `authenticated` so visitors without an account can send a request.
- No SELECT policy: requests are write-only from the app, readable only by the site owner via privileged access.
- Revoke all other privileges so anonymous users can only insert.
*/

CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON contact_requests FROM anon, authenticated;
GRANT INSERT (name, email, message) ON contact_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_contact_requests" ON contact_requests;

CREATE POLICY "anon_insert_contact_requests"
ON contact_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
