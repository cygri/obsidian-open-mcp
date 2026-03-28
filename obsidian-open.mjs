#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { execFile } from "node:child_process";

const server = new McpServer({
  name: "obsidian-open",
  version: "1.0.0",
});

function encodePathSegments(path) {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

function openCommand() {
  switch (process.platform) {
    case "darwin":
      return "open";
    case "linux":
      return "xdg-open";
    case "win32":
      return "start";
    default:
      throw new Error(`Unsupported platform: ${process.platform}`);
  }
}

server.tool(
  "open_in_obsidian",
  "Open a file in Obsidian",
  {
    file: z.string().describe("File path relative to the vault root, e.g. Projects/My Project.md"),
    vault: z.string().optional().default("My Drive").describe("Obsidian vault name"),
  },
  async ({ file, vault }) => {
    const params = new URLSearchParams({ vault });
    const url = `obsidian://open?${params}&file=${encodePathSegments(file)}`;

    await new Promise((resolve, reject) => {
      execFile(openCommand(), [url], (error) => {
        if (error) reject(error);
        else resolve();
      });
    });

    return {
      content: [{ type: "text", text: `Opened ${file} in Obsidian` }],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
