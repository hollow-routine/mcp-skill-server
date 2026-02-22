# MCP Skill Server Skeleton

Minimal MCP server skeleton you can fork and extend to build your own MCP skills.

## What this gives you

- Stdio-based MCP server
- Auto-loads JSON skill definitions from `skills/*.json`
- Exposes those skills as MCP tools
- Stub execution handler you can replace with real logic

## Quick start

```bash
cd mcp-skill-server
npm install
npm run dev
```

Build + run:

```bash
npm run build
npm start
```

## Add a new skill

Create a new file in `skills/`, for example `skills/my-skill.json`:

```json
{
  "id": "my-skill",
  "title": "My Skill",
  "description": "Does something useful",
  "inputSchema": {
    "type": "object",
    "properties": {
      "query": { "type": "string" }
    },
    "required": ["query"]
  }
}
```

Then implement real behavior in `src/index.ts` inside `CallToolRequestSchema` handler.

## Fork workflow

1. Fork this folder/repo
2. Rename server (`name` in `src/index.ts` + `package.json`)
3. Add your skills under `skills/`
4. Replace stub execution with real code
5. Hook into your MCP host/client config
