-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- 1. Profiles Table (Tied to Auth User)
create table profiles (
  id uuid references auth.users not null primary key,
  display_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table profiles enable row level security;
create policy "Users can view own profile." on profiles for select using (auth.uid() = id);
create policy "Users can update own profile." on profiles for update using (auth.uid() = id);

-- Trigger to automatically create a profile for new users
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Hosts Table
create type host_status as enum ('online', 'offline', 'unknown');

create table hosts (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references auth.users not null,
  name text not null,
  status host_status default 'unknown'::host_status,
  last_seen_at timestamp with time zone default timezone('utc'::text, now()),
  connection_type text default 'tunnel',
  agent_version text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table hosts enable row level security;
create policy "Users can CRUD own hosts." on hosts for all using (auth.uid() = owner_id);

-- 3. Projects Table
create table projects (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references auth.users not null,
  host_id uuid references hosts(id),
  name text not null,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table projects enable row level security;
create policy "Users can CRUD own projects." on projects for all using (auth.uid() = owner_id);

-- 4. Agents Table
create type agent_type as enum ('orchestrator', 'worker', 'subagent');

create table agents (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references auth.users not null,
  project_id uuid references projects(id),
  name text not null,
  type agent_type default 'worker'::agent_type,
  config_json jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table agents enable row level security;
create policy "Users can CRUD own agents." on agents for all using (auth.uid() = owner_id);

-- 5. LLM Profiles Table
create table llm_profiles (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references auth.users not null,
  name text not null,
  provider text not null default 'openclaw_local',
  model text not null,
  params jsonb default '{}'::jsonb,
  usage_rule text
);
alter table llm_profiles enable row level security;
create policy "Users can CRUD own llm_profiles." on llm_profiles for all using (auth.uid() = owner_id);

-- 6. Tasks Table
create type task_status as enum ('queued', 'running', 'succeeded', 'failed', 'cancelled');

create table tasks (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references auth.users not null,
  project_id uuid references projects(id),
  host_id uuid references hosts(id),
  agent_id uuid references agents(id),
  title text not null,
  input_payload jsonb default '{}'::jsonb,
  status task_status default 'queued'::task_status,
  priority integer default 0,
  retries_allowed integer default 3,
  retries_used integer default 0,
  timeout_seconds integer default 3600,
  security_budget jsonb default '{}'::jsonb,
  llm_profile_id uuid references llm_profiles(id),
  langsmith_run_id text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  started_at timestamp with time zone,
  finished_at timestamp with time zone
);
alter table tasks enable row level security;
create policy "Users can CRUD own tasks." on tasks for all using (auth.uid() = owner_id);

-- 7. Task Events Table (Audit Log)
create type event_level as enum ('debug', 'info', 'warn', 'error');

create table task_events (
  id uuid default uuid_generate_v4() primary key,
  task_id uuid references tasks(id) on delete cascade not null,
  level event_level default 'info'::event_level,
  message text not null,
  data jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table task_events enable row level security;
-- Complex check for task owner via join, but for simplicity we rely on the client or edge function. 
-- A stricter RLS policy joins tasks to verify owner:
create policy "Users can view own task events." on task_events 
  for select using (
    exists (select 1 from tasks where tasks.id = task_events.task_id and tasks.owner_id = auth.uid())
  );
create policy "Users can insert own task events." on task_events 
  for insert with check (
    exists (select 1 from tasks where tasks.id = task_events.task_id and tasks.owner_id = auth.uid())
  );
-- Force IMMUTABILITY for task events (No Updates or Deletes allowed)

-- 8. Artifacts Table
create type artifact_type as enum ('text', 'markdown', 'pdf', 'docx', 'json', 'image', 'zip', 'other');

create table artifacts (
  id uuid default uuid_generate_v4() primary key,
  task_id uuid references tasks(id) on delete cascade not null,
  type artifact_type default 'other'::artifact_type,
  title text not null,
  storage_path text,
  drive_file_id text,
  drive_folder_id text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table artifacts enable row level security;
create policy "Users can CRUD own artifacts." on artifacts for all using (
    exists (select 1 from tasks where tasks.id = artifacts.task_id and tasks.owner_id = auth.uid())
);

-- 9. Integrations Table
create type provider_enum as enum ('google_drive', 'langsmith', 'rayban_meta');

create table integrations (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references auth.users not null,
  provider provider_enum not null,
  access_token_encrypted text not null,
  refresh_token_encrypted text,
  expires_at timestamp with time zone,
  metadata jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table integrations enable row level security;
create policy "Users can CRUD own integrations." on integrations for all using (auth.uid() = owner_id);

-- Enable Realtime
alter publication supabase_realtime add table tasks;
alter publication supabase_realtime add table task_events;
