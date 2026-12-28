---
title: Getting started
description: Install Outpost, sign in, and send your first request.
order: 1
---

# Getting started

Outpost is a desktop API client. Download the installer for your OS, sign in, and start building requests.

## 1. Download & install

1. Open the [Download page](../../download/).
2. Pick the installer for your platform (Linux `.deb` / `.AppImage`, Windows `.msi` / `.exe`, or macOS `.dmg`).
3. Run the installer and launch **Outpost**.

## 2. Sign in

Create an account or sign in with an existing one. You'll land in a workspace where you can invite teammates later.

## 3. Send your first request

1. Create a **collection** (or use the default).
2. Add a request - choose a method (e.g. `GET`) and paste a URL.
3. Optionally add headers or a body.
4. Click **Send**.

The response panel shows status, timing, and the body.

## 4. Use environments

Create an environment with variables like `baseUrl` and `token`. Reference them in URLs and headers with `{{var}}` syntax:

```
GET {{baseUrl}}/v1/users
Authorization: Bearer {{token}}
```

Variable **names** sync across devices; their **values** stay on the device.

Mark anything sensitive as `secret`. Run history syncs, and it can include the values of normal variables that a request used. Secret variables are saved as `{{name}}` instead.

## 5. Work offline

Edits queue locally while you're offline and flush when you reconnect. Sync status appears at the bottom of the sidebar. Conflicts are surfaced for review instead of silent overwrites.

## Next

- [Set up the MCP server](../mcp-setup/) so AI agents can work with you
- Browse the [changelog](../../changelog/) for what's new
