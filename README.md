# obsidian-open

An MCP server that lets Claude Cowork open files in Obsidian.

## What it does

Provides a single tool `open_in_obsidian` that opens a file in Obsidian via the `obsidian://open` URI scheme.

**Parameters:**
- `file` (required) — path relative to the vault root, e.g. `Projects/My Project.md`
- `vault` (optional) — vault name, defaults to `My Drive`

## Install

```sh
npm install
```

Add to your Claude Cowork MCP config:

```json
{
  "mcpServers": {
    "obsidian-open": {
      "command": "node",
      "args": ["/absolute/path/to/obsidian-open.mjs"]
    }
  }
}
```

## Notes

- Default vault name: `My Drive`
- Supports macOS, Linux (`xdg-open`), and Windows (`start`)
- stdio transport only
