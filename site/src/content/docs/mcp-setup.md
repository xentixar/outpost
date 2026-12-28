---
title: MCP setup
description: Connect an AI agent to Outpost's local MCP server.
order: 2
---

# MCP setup

Outpost includes a local **Model Context Protocol** server with **26 tools**. Agents can browse your workspaces, build and run requests, use WebSocket and Sockeon connections, manage environments, read history, and import or export OpenAPI.

It runs on your computer over **stdio** and passes calls to the desktop app, so keep Outpost open and signed in while an agent works. It needs **Node.js 20 or newer**.

## 1. Copy the setup

1. Open Outpost and sign in.
2. Go to **Account menu → Personal settings → Local MCP**.
3. Choose your agent and copy the setup.

For Claude Code, that is a command like this:

```bash
claude mcp add --scope user outpost -- node "/path/to/com.outpost.desktop/mcp/stdio.mjs"
```

Cursor and most other clients use a server entry like this:

```json
{
  "mcpServers": {
    "outpost": {
      "command": "node",
      "args": ["/path/to/com.outpost.desktop/mcp/stdio.mjs"]
    }
  }
}
```

The script stays in the app's data folder, so its path does not change with updates:

| OS | Path |
|---|---|
| Linux | `~/.local/share/com.outpost.desktop/mcp/stdio.mjs` |
| macOS | `~/Library/Application Support/com.outpost.desktop/mcp/stdio.mjs` |
| Windows | `%APPDATA%\com.outpost.desktop\mcp\stdio.mjs` |

## 2. Choose what agents can do

Set the access level on the same settings page.

| Access | What agents can do |
|---|---|
| Off | Nothing; agents cannot connect |
| Read only | Look at requests, environments and history |
| Read and run | Also send requests, use sockets and switch environments |
| Full access (default) | Also create, change and delete collections, requests and environments |

Agents cannot manage your account, members or invites.

## 3. Keep secrets hidden

Mark sensitive variables as `secret`. Agents see their names but not their values, and known values are replaced with `{{name}}` in results. Requests still use the real values.

This prevents accidental exposure. An agent that may run requests can still send a secret to a server it chooses, so use **Read only** for agents you don't fully trust.

## Tips

- Updating from 1.4 or earlier? Reconnect the server in your agent. Tool names changed in 1.5.0, so permissions saved for the old names need to be set again.
- If an agent says Outpost is not available, check that the app is open and signed in.
- New to the app? See [Getting started](../getting-started/).
