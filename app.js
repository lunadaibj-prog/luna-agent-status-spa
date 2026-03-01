const snapshot = {
  environment: {
    runtime: "agent=main",
    host: "Luna’s Mac mini",
    os: "Darwin 24.6.0 (arm64)",
    node: "v22.22.0",
    model: "openai-codex/gpt-5.3-codex",
    channel: "telegram",
    timezone: "Asia/Dubai (GMT+4)",
    workspace: "/Users/luna/.openclaw/workspace",
  },
  agents: {
    activeSubagents: [],
    recentSubagents: [],
    allowedAgentIds: ["main"],
  },
  meta: {
    generatedAt: new Date().toISOString(),
    source: "OpenClaw tools (subagents list, agents_list)",
  },
};

const envList = document.getElementById("environment-list");
Object.entries(snapshot.environment).forEach(([key, value]) => {
  const li = document.createElement("li");
  li.innerHTML = `<strong>${key}</strong>: ${value}`;
  envList.appendChild(li);
});

const agentsContent = document.getElementById("agents-content");
if (snapshot.agents.activeSubagents.length === 0) {
  const p = document.createElement("p");
  p.className = "empty";
  p.textContent = "No active sub-agents right now.";
  agentsContent.appendChild(p);
}

if (snapshot.agents.allowedAgentIds.length > 0) {
  const p = document.createElement("p");
  p.innerHTML = `Allowed agent IDs: ${snapshot.agents.allowedAgentIds
    .map((id) => `<code>${id}</code>`)
    .join(", ")} <span class="badge">configured</span>`;
  agentsContent.appendChild(p);
}

const metaList = document.getElementById("meta-list");
Object.entries(snapshot.meta).forEach(([key, value]) => {
  const li = document.createElement("li");
  li.innerHTML = `<strong>${key}</strong>: ${value}`;
  metaList.appendChild(li);
});
