# 🚀 Macmillan Design System MCP Server - Client Instructions

## Instant Discovery (For Any MCP Client)

**The server now exposes its own documentation!** Any client connecting to this MCP server can immediately discover how to use it:

### 📖 Get Complete Instructions
```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call", 
  "params": {
    "name": "get_usage_instructions",
    "arguments": {"format": "markdown"}
  }
}
```

### 📚 Access Documentation Resource
```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "resources/read",
  "params": {"uri": "design-system://documentation"}
}
```

---

## Available Self-Discovery Endpoints

| Endpoint | Purpose | Response |
|----------|---------|----------|
| `get_usage_instructions` | Complete server documentation | JSON or Markdown format |
| `design-system://documentation` | Static documentation resource | JSON format |
| `tools/list` | List all available tools | Tool specifications |
| `resources/list` | List all available resources | Resource catalog |

---

## 🎯 Common Client Workflows

### AI Assistants (Claude, ChatGPT, etc.)
Simply ask:
- *"How do I use this design system server?"*
- *"Show me the available endpoints"* 
- *"What design tokens are available?"*

The server will provide comprehensive instructions automatically.

### Developers
```bash
# Get complete API documentation
echo '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_usage_instructions","arguments":{}}}' | node build/index.js

# Test all endpoints
npm test
```

### Quick Setup Test
```bash
# Verify server responds
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' | node build/index.js
```

---

## 📋 Summary of Capabilities

- **5 Interactive Tools**: Get tokens, guidelines, generate components
- **3 Static Resources**: Complete tokens, guidelines, documentation  
- **Self-Documenting**: Clients can discover usage instructions automatically
- **ITCSS Architecture**: Settings (primitives) and Tokens (semantic) layers
- **Component Generation**: React + TypeScript + SCSS with your design tokens

---

## 🔧 Claude Desktop Setup

1. **Add to config** (`claude_desktop_config.json`):
```json
{
  "mcpServers": {
    "macmillan-design-system": {
      "command": "node",
      "args": ["D:/CODE/AI/mcp-servers/mcp-design-system/build/index.js"],
      "env": {}
    }
  }
}
```

2. **Restart Claude Desktop**

3. **Ask**: *"What can you do with the Macmillan design system?"*

---

**The key advantage**: Any client connecting to this server can immediately ask "How do I use this?" and get comprehensive instructions without needing external documentation!