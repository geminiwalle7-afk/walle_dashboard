// ---------------------------------------------------------------------------
// TYPES / CONTRACT V1
// This file serves as the Single Source of Truth for OpenClaw Data Models
// It MUST be exactly synchronized between:
// 1. Supabase Database Schema
// 2. React Control Panel Frontend (here)
// 3. OpenClaw Host Agent (Python/Node)
// ---------------------------------------------------------------------------

export type HostStatus = "online" | "offline" | "unknown";
export type AgentType = "orchestrator" | "worker" | "subagent";
export type TaskStatus = "queued" | "running" | "succeeded" | "failed" | "cancelled";
export type EventLevel = "debug" | "info" | "warn" | "error";
export type ArtifactType = "text" | "markdown" | "pdf" | "docx" | "json" | "image" | "zip" | "other";
export type ProviderEnum = "google_drive" | "langsmith" | "rayban_meta";

export interface Profile {
    id: string; // Auth UUID
    display_name: string | null;
    created_at: string;
}

export interface Host {
    id: string;
    owner_id: string;
    name: string;
    status: HostStatus;
    last_seen_at: string;
    connection_type: string;
    agent_version: string | null;
    created_at: string;
}

export interface Project {
    id: string;
    owner_id: string;
    host_id: string | null;
    name: string;
    description: string | null;
    created_at: string;
    updated_at: string;
}

export interface Agent {
    id: string;
    owner_id: string;
    project_id: string | null;
    name: string;
    type: AgentType;
    config_json: Record<string, any>;
    created_at: string;
}

export interface TaskInputPayload {
    prompt: string;
    objectives: string[];
    resources: Array<{ type: string; url?: string; id?: string }>;
}

export interface SecurityBudget {
    allowed_paths: string[];
    blocked_commands: string[];
    max_network_requests: number;
    max_cost_usd?: number;
}

export interface Task {
    id: string;
    owner_id: string;
    project_id: string | null;
    host_id: string | null;
    agent_id: string | null;
    title: string;
    input_payload: TaskInputPayload;
    status: TaskStatus;
    priority: number;
    retries_allowed: number;
    retries_used: number;
    timeout_seconds: number;
    security_budget: SecurityBudget;
    llm_profile_id: string | null;
    langsmith_run_id: string | null;
    created_at: string;
    started_at: string | null;
    finished_at: string | null;
}

export interface TaskEvent {
    id: string;
    task_id: string;
    level: EventLevel;
    message: string;
    data: Record<string, any>; // Arbitrary tool execution details
    created_at: string;
}

export interface Artifact {
    id: string;
    task_id: string;
    type: ArtifactType;
    title: string;
    storage_path: string | null;
    drive_file_id: string | null;
    drive_folder_id: string | null;
    created_at: string;
}
