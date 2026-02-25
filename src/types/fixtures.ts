import type { Host, Project, Task, Agent, Profile } from "./contract-v1"

export const MOCK_PROFILE: Profile = {
    id: "user-123",
    display_name: "OpenClaw Admin",
    created_at: new Date().toISOString(),
}

export const MOCK_HOSTS: Host[] = [
    {
        id: "host-1",
        owner_id: "user-123",
        name: "Main Desktop (Windows)",
        status: "online",
        last_seen_at: new Date().toISOString(),
        connection_type: "tunnel",
        agent_version: "1.0.0",
        created_at: new Date().toISOString(),
    },
]

export const MOCK_PROJECTS: Project[] = [
    {
        id: "proj-1",
        owner_id: "user-123",
        host_id: "host-1",
        name: "System Operations",
        description: "Automated PC control and file management",
        created_at: new Date(Date.now() - 86400000).toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: "proj-2",
        owner_id: "user-123",
        host_id: "host-1",
        name: "Deep Research",
        description: "Web scraping and content aggregation",
        created_at: new Date(Date.now() - 172800000).toISOString(),
        updated_at: new Date().toISOString(),
    }
]

export const MOCK_AGENTS: Agent[] = [
    {
        id: "agent-1",
        owner_id: "user-123",
        project_id: "proj-1",
        name: "System Controller",
        type: "orchestrator",
        config_json: { can_execute_bash: true },
        created_at: new Date().toISOString(),
    }
]

export const MOCK_TASKS: Task[] = [
    {
        id: "task-1",
        owner_id: "user-123",
        project_id: "proj-1",
        host_id: "host-1",
        agent_id: "agent-1",
        title: "Clean temp folder",
        input_payload: { prompt: "Delete all files in /tmp older than 2 days", objectives: [], resources: [] },
        status: "succeeded",
        priority: 1,
        retries_allowed: 3,
        retries_used: 0,
        timeout_seconds: 300,
        security_budget: { allowed_paths: ["/tmp"], blocked_commands: ["sudo"], max_network_requests: 0 },
        llm_profile_id: null,
        langsmith_run_id: null,
        created_at: new Date(Date.now() - 3600000).toISOString(),
        started_at: new Date(Date.now() - 3500000).toISOString(),
        finished_at: new Date(Date.now() - 3400000).toISOString(),
    },
    {
        id: "task-2",
        owner_id: "user-123",
        project_id: "proj-1",
        host_id: "host-1",
        agent_id: "agent-1",
        title: "Format external drive",
        input_payload: { prompt: "Format D: drive", objectives: [], resources: [] },
        status: "failed",
        priority: 5,
        retries_allowed: 1,
        retries_used: 1,
        timeout_seconds: 600,
        security_budget: { allowed_paths: [], blocked_commands: ["format"], max_network_requests: 0 },
        llm_profile_id: null,
        langsmith_run_id: null,
        created_at: new Date(Date.now() - 1800000).toISOString(),
        started_at: new Date(Date.now() - 1750000).toISOString(),
        finished_at: new Date(Date.now() - 1700000).toISOString(),
    },
    {
        id: "task-3",
        owner_id: "user-123",
        project_id: "proj-1",
        host_id: "host-1",
        agent_id: "agent-1",
        title: "Update all packages",
        input_payload: { prompt: "Run npm update across all codebases", objectives: [], resources: [] },
        status: "running",
        priority: 2,
        retries_allowed: 3,
        retries_used: 0,
        timeout_seconds: 3600,
        security_budget: { allowed_paths: ["/code"], blocked_commands: ["rm"], max_network_requests: 500 },
        llm_profile_id: null,
        langsmith_run_id: null,
        created_at: new Date(Date.now() - 500000).toISOString(),
        started_at: new Date(Date.now() - 400000).toISOString(),
        finished_at: null,
    },
    // 3 Queued Tasks
    ...Array.from({ length: 3 }).map((_, i) => ({
        id: `task-q${i}`,
        owner_id: "user-123",
        project_id: "proj-2",
        host_id: "host-1",
        agent_id: "agent-1",
        title: `Research Topic ${i + 1}`,
        input_payload: { prompt: `Find latest papers on LLM Agents ${i}`, objectives: [], resources: [] },
        status: "queued" as const,
        priority: 0,
        retries_allowed: 3,
        retries_used: 0,
        timeout_seconds: 3600,
        security_budget: { allowed_paths: [], blocked_commands: [], max_network_requests: 100 },
        llm_profile_id: null,
        langsmith_run_id: null,
        created_at: new Date().toISOString(),
        started_at: null,
        finished_at: null,
    }))
]
