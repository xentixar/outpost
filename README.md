<div align="center">

<img src="site/public/logo.svg" width="88" alt="">

# Outpost

**The API client that keeps working offline.**

Build and send requests with or without a connection, share them with your team, and let AI agents work in the same app.

[![Latest release](https://img.shields.io/github/v/release/xentixar/outpost?label=release&color=cc4408)](https://github.com/xentixar/outpost/releases/latest)
![Windows, macOS and Linux](https://img.shields.io/badge/Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-5b5e63)

[**Download**](https://xentixar.github.io/outpost/download/) · [Website](https://xentixar.github.io/outpost/) · [Docs](https://xentixar.github.io/outpost/docs/) · [Changelog](https://xentixar.github.io/outpost/changelog/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/app-dark.webp">
  <img src="site/public/app-light.webp" alt="Outpost with a Create order request open: collections on the left, the JSON body in the middle, and a 201 Created response on the right.">
</picture>

</div>

## What it does

- **Works offline.** Workspaces are saved on your device. Edits you make offline sync when you reconnect, and if a teammate changed the same thing, you choose which version to keep.
- **HTTP and live connections.** Send HTTP requests with JSON, form, file or GraphQL bodies, or open a WebSocket or [Sockeon](https://github.com/sockeon) connection and watch messages arrive.
- **Environments.** Write `{{base_url}}` once, then switch between local, staging and production.
- **Shared workspaces.** Invite people as admins, editors or viewers.
- **Docs and history.** Write Markdown docs beside your requests, and reopen past runs with their responses.
- **OpenAPI.** Import a spec as a collection, or export a collection as a spec.
- **AI agents.** Connect Claude Code, Cursor, VS Code or another MCP client, and decide how much it may do.

## Install

Get the file for your system from the [download page](https://xentixar.github.io/outpost/download/) or the [latest release](https://github.com/xentixar/outpost/releases/latest).

| System | File |
|---|---|
| Windows | `x64-setup.exe`, or `.msi` |
| macOS, Apple silicon (M1 and newer) | `aarch64.dmg` |
| macOS, Intel | `x64.dmg` |
| Debian, Ubuntu | `.deb` |
| Fedora, openSUSE | `.rpm` |
| Other Linux | `.AppImage` |

The `.app.tar.gz` files in a release are not installers, so you can ignore them.

### Windows

Run the installer. It is not code-signed yet, so Windows may show "Windows protected your PC". If you downloaded it from this repo, choose **More info → Run anyway**.

### macOS

1. Open the `.dmg` and drag **Outpost** to **Applications**.
2. Open Outpost. It is not notarized by Apple yet, so macOS may block it the first time.
3. If it does, go to **System Settings → Privacy & Security** and choose **Open Anyway**.

If macOS says the app is damaged, and you downloaded it from this repo, run this and open it again:

```bash
xattr -dr com.apple.quarantine /Applications/Outpost.app
```

### Linux

Run the command for your file in the folder you downloaded it to.

```bash
# Debian, Ubuntu
sudo apt install ./Outpost_*_amd64.deb

# Fedora
sudo dnf install ./Outpost-*.x86_64.rpm

# Any distribution
chmod +x Outpost_*_amd64.AppImage && ./Outpost_*_amd64.AppImage
```

### Updating

Outpost does not update itself. Install the new version over the old one; your account and workspaces stay. To hear about new versions, choose **Watch → Custom → Releases** at the top of this page.

## Send your first request

1. Open Outpost and create an account, or sign in.
2. Create a collection and add a request to it.
3. Choose a method, enter a URL and press **Send**, or <kbd>Ctrl</kbd> <kbd>Enter</kbd> (<kbd>⌘</kbd> <kbd>Enter</kbd> on macOS).

To reuse values, create an environment and refer to its variables with double braces:

```http
GET {{base_url}}/orders
Authorization: Bearer {{api_token}}
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/environments-dark.webp">
  <img src="site/public/environments-light.webp" width="720" alt="The Staging environment in Outpost, with a base URL, a hidden secret token and other variables.">
</picture>

The [getting started guide](https://xentixar.github.io/outpost/docs/getting-started/) goes further.

## Connect an AI agent

Outpost includes a local [MCP](https://modelcontextprotocol.io) server, so an agent can find, build, run and debug requests in the app you have open. It needs [Node.js](https://nodejs.org) 20 or newer.

1. In Outpost, go to **Account menu → Personal settings → Local MCP**.
2. Choose how much agents may do. New installs start with **Full access**.
3. Choose your agent, copy the setup and add it to the agent.

| Access | Agents can |
|---|---|
| Off | Do nothing |
| Read only | See requests, environments and history |
| Read and run | Also send requests and use live connections |
| Full access | Also create, change and delete things in your workspaces |

Keep Outpost open and signed in while the agent works. Then ask for something like:

> Read this project's API routes and save them as requests in Outpost.

The [MCP guide](https://xentixar.github.io/outpost/docs/mcp-setup/) has the setup for each agent.

## What is stored where

Everything is saved on your device. This is what also syncs to Outpost's server:

| | Synced | Who sees it |
|---|---|---|
| Collections, requests and docs | Yes | Everyone in the workspace |
| Variable names and types | Yes | Everyone in the workspace |
| Variable **values** | **No** | Only you, on this device |
| Run history | Yes, with secrets saved as `{{name}}` | Only you |

Mark tokens and passwords as **secret**. History can include the values of ordinary variables, and anything you type straight into a request syncs with it. To keep responses out of history, turn off **Save responses in history** in the settings.

Agents see the names of secret variables, not their values. An agent that may run requests can still send a secret to a server it chooses, so use **Read only** for agents you don't fully trust.

## Help

Found a bug or missing something? [Open an issue](https://github.com/xentixar/outpost/issues) with your system, your Outpost version, and what happened. Leave out tokens and private URLs.

## About this repo

This repo holds Outpost's installers and its [website](site). The app's source code is not public.
