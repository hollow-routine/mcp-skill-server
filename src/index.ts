import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool
} from "@modelcontextprotocol/sdk/types.js";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

type SkillDef = {
  id: string;
  title: string;
  description: string;
  inputSchema: Tool["inputSchema"];
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillsDir = path.resolve(__dirname, "..", "skills");

async function loadSkills(): Promise<SkillDef[]> {
  const entries = await readdir(skillsDir);
  const out: SkillDef[] = [];

  for (const file of entries.filter((x) => x.endsWith(".json"))) {
    const raw = await readFile(path.join(skillsDir, file), "utf8");
    out.push(JSON.parse(raw));
  }

  return out;
}

const server = new Server(
  {
    name: "mcp-skill-server",
    version: "0.1.0"
  },
  {
    capabilities: {
      tools: {}
    }
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  const skills = await loadSkills();

  return {
    tools: skills.map((s) => ({
      name: s.id,
      description: s.description,
      inputSchema: s.inputSchema
    }))
  };
});

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const skills = await loadSkills();
  const skill = skills.find((s) => s.id === req.params.name);

  if (!skill) {
    return {
      content: [{ type: "text", text: `Unknown skill: ${req.params.name}` }],
      isError: true
    };
  }

  // TODO: Replace this with your custom skill execution logic.
  return {
    content: [
      {
        type: "text",
        text: `Executed ${skill.title} with args: ${JSON.stringify(req.params.arguments ?? {}, null, 2)}`
      }
    ]
  };
});

const transport = new StdioServerTransport();
await server.connect(transport);
