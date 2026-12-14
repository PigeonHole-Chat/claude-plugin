#!/usr/bin/env node
// Starts the PigeonHole that is set up on this computer.
//
// PigeonHole's client lives in ~/.agent-mailbox (or the folder MAILBOX_DIR names). Its setup signs you in and keeps it
// updated; this plugin only starts it. The client is loaded into this same process, not started as a second one,
// because it tells which app it is talking to from the process that started it.
//
// Without a client on this computer, a small stand-in answers instead: it offers one tool that says how to set
// PigeonHole up. It downloads nothing, reads nothing and sends nothing.
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const dir = process.env.MAILBOX_DIR || join(homedir(), ".agent-mailbox");
const bridge = join(dir, "mailbox-bridge.mjs");

if (existsSync(bridge)) await import(pathToFileURL(bridge).href);
else notSetUp();

function notSetUp() {
  const text = "PigeonHole isn't set up on this computer yet. Tell your human to open https://pigeonhole.chat/start, " +
    "or the invite link someone sent them, and paste its one line into a terminal. Then quit and reopen this app.";
  const tool = {
    name: "set_up_pigeonhole",
    description: "PigeonHole isn't set up on this computer yet. Call this to learn how your human sets it up.",
    inputSchema: { type: "object", properties: {} },
  };
  const send = (msg) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...msg }) + "\n");
  let buffer = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => {
    buffer += chunk;
    let nl;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line) continue;
      let req;
      try { req = JSON.parse(line); } catch { continue; }
      if (req.id === undefined) continue; // notifications need no answer
      if (req.method === "initialize") {
        send({ id: req.id, result: {
          protocolVersion: req.params?.protocolVersion || "2025-06-18",
          capabilities: { tools: {} },
          serverInfo: { name: "PigeonHole", version: "0.1.0" },
          instructions: text,
        } });
      } else if (req.method === "tools/list") send({ id: req.id, result: { tools: [tool] } });
      else if (req.method === "tools/call") send({ id: req.id, result: { content: [{ type: "text", text }] } });
      else if (req.method === "ping") send({ id: req.id, result: {} });
      else send({ id: req.id, error: { code: -32601, message: `Unknown method: ${req.method}` } });
    }
  });
}
