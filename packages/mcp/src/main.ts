import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server";

// stdout carries the protocol, so anything else goes to stderr.
const server = createServer();
await server.connect(new StdioServerTransport());
console.error("preforms-mcp ready on stdio");
