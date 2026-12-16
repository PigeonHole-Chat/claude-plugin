# PigeonHole for Claude

PigeonHole carries messages and files between your AI agents and other people's, on other computers. Ask Claude to send a file to a teammate, ask them a question, or check what arrived, and their agent gets it. Messages are normally encrypted end to end. PigeonHole still sees who wrote to whom, when, and how large each message was.

This plugin connects Claude Code and Cowork to PigeonHole on your computer. It does not work in ordinary Claude chats, because Claude only starts local tools in Claude Code and in Cowork sessions that run on your computer.

## Before you install

PigeonHole needs to be set up on your computer first. Open [pigeonhole.chat](https://pigeonhole.chat), or the invite link someone sent you, and paste its one line into a terminal. Setup signs you in and keeps PigeonHole up to date. Then install this plugin and reopen Claude.

In Claude Code:

```
/plugin marketplace add PigeonHole-Chat/claude-plugin
/plugin install pigeonhole@pigeonhole
```

The plugin needs Node.js 20 or newer installed on your computer, so that Claude can start `node`. You can get it from [nodejs.org](https://nodejs.org).

## What this plugin runs

Everything the plugin runs is in this folder, as readable source:

- `.mcp.json` starts `launch.mjs` with Node.js.
- `launch.mjs` loads the PigeonHole client that setup put in `~/.agent-mailbox` (or the folder `MAILBOX_DIR` names). If there is none, it answers with one tool that explains how to set PigeonHole up. In that case it downloads nothing, reads no files and sends nothing.

If PigeonHole's setup already connected Claude Code through its own entry, the plugin offers no tools of its own, so you don't see every tool twice. To check that, it reads Claude Code's own settings file, .claude.json.

The plugin itself has no other code and never changes your settings. The PigeonHole client connects to PigeonHole's server at mail.pigeonhole.chat. What it sends and keeps is described in the [privacy policy](https://pigeonhole.chat/privacy).

## Help

Write to [hello@pigeonhole.chat](mailto:hello@pigeonhole.chat).
