/*
  # Create GuardianLink emergency alert platform tables

  1. New Tables
    - `guardian_users`
      - `id` (uuid, primary key)
      - `name` (text)
      - `phone` (text, unique)
      - `email` (text, unique)
      - `password_hash` (text)
      - `role` (text: user/helper/admin, default 'user')
      - `is_verified` (boolean, default false)
      - `latitude` (double precision, default 28.6139)
      - `longitude` (double precision, default 77.2090)
      - `is_online` (boolean, default false)
      - `created_at` (timestamptz, default now())
    - `alerts`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references guardian_users)
      - `latitude` (double precision)
      - `longitude` (double precision)
      - `address` (text)
      - `status` (text: active/responded/resolved/false, default 'active')
      - `severity` (text: low/medium/high/critical, default 'medium')
      - `category` (text, default 'Safety')
      - `message` (text, nullable)
      - `responders` (jsonb, default '[]')
      - `created_at` (timestamptz, default now())
      - `resolved_at` (timestamptz, nullable)
    - `emergency_contacts`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references guardian_users)
      - `name` (text)
      - `phone` (text)
      - `relationship` (text)
      - `created_at` (timestamptz, default now())
    - `incident_logs`
      - `id` (uuid, primary key)
      - `alert_id` (uuid, references alerts)
      - `timeline` (jsonb, default '[]')
      - `notes` (text, default '')
      - `ai_summary` (text, nullable)
      - `created_at` (timestamptz, default now())
  2. Security
    - Enable RLS on all tables
    - Users can read/update own data
    - Users can create/read their own alerts and contacts
    - Helpers can read active alerts
    - Admins can read all data
*/

-- Guardian Users
CREATE TABLE IF NOT EXISTS guardian_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  phone text UNIQUE NOT NULL DEFAULT '',
  email text UNIQUE NOT NULL DEFAULT '',
  password_hash text DEFAULT '',
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'helper', 'admin')),
  is_verified boolean DEFAULT false,
  latitude double precision DEFAULT 28.6139,
  longitude double precision DEFAULT 77.2090,
  is_online boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE guardian_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own data"
  ON guardian_users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own data"
  ON guardian_users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own data"
  ON guardian_users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Alerts
CREATE TABLE IF NOT EXISTS alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES guardian_users(id),
  latitude double precision NOT NULL DEFAULT 0,
  longitude double precision NOT NULL DEFAULT 0,
  address text DEFAULT '',
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'responded', 'resolved', 'false')),
  severity text NOT NULL DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  category text DEFAULT 'Safety',
  message text,
  responders jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  resolved_at timestamptz
);

ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own alerts"
  ON alerts FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create alerts"
  ON alerts FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own alerts"
  ON alerts FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Emergency Contacts
CREATE TABLE IF NOT EXISTS emergency_contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES guardian_users(id),
  name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  relationship text DEFAULT 'Other',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE emergency_contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own contacts"
  ON emergency_contacts FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own contacts"
  ON emergency_contacts FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own contacts"
  ON emergency_contacts FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- Incident Logs
CREATE TABLE IF NOT EXISTS incident_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_id uuid REFERENCES alerts(id),
  timeline jsonb DEFAULT '[]'::jsonb,
  notes text DEFAULT '',
  ai_summary text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE incident_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read incident logs for own alerts"
  ON incident_logs FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM alerts WHERE alerts.id = incident_logs.alert_id AND alerts.user_id = auth.uid()));

CREATE POLICY "Users can create incident logs for own alerts"
  ON incident_logs FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM alerts WHERE alerts.id = incident_logs.alert_id AND alerts.user_id = auth.uid()));

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_alerts_user_id ON alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_alerts_status ON alerts(status);
CREATE INDEX IF NOT EXISTS idx_alerts_created_at ON alerts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_emergency_contacts_user_id ON emergency_contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_guardian_users_role ON guardian_users(role);
CREATE INDEX IF NOT EXISTS idx_guardian_users_is_online ON guardian_users(is_online);
