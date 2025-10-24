# Quick Start Guide - Macmillan Design System MCP Server

## 🚀 For AI Assistants (Claude, etc.)

### Setup (One-time)
1. **Add to Claude Desktop configuration:**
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

### Common Requests
- *"Show me all color tokens from the Macmillan design system"*
- *"Generate a primary button component using the design system"*
- *"What are the typography guidelines for headings?"*
- *"Create a card component with hero styling"*

---

## 🛠️ For Developers

### Setup
```bash
# Clone and setup
git clone <repo-url>
cd mcp-design-system
npm install
npm run build

# Test all endpoints
npm test
```

### Quick API Calls
```bash
# Get all color tokens
echo '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_design_tokens","arguments":{"layer":"tokens","category":"colors"}}}' | node build/index.js

# Generate a button
echo '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"generate_component","arguments":{"componentType":"button","variant":"primary"}}}' | node build/index.js
```

---

## 🎨 For Designers

### What You Can Get
- **All design tokens** organized by ITCSS layers (settings/tokens)
- **Color palettes** with semantic naming
- **Spacing scales** for consistent layouts  
- **Typography scales** with line heights and weights
- **Component guidelines** with usage rules

### Example Queries
- Get the complete color palette: `layer: "all", category: "colors"`
- Get spacing tokens: `category: "spacing"`
- Get button guidelines: `componentName: "button"`

---

## 🔧 For Product Managers

### Available Components
| Component | Status | Variants | Use Cases |
|-----------|--------|----------|-----------|
| **Button** | ✅ Ready | 5 variants | CTAs, forms, navigation |
| **Card** | ✅ Ready | 4 variants | Content grouping, features |
| **Input** | ✅ Ready | 6 types | Forms, search, data entry |
| **Heading** | ✅ Ready | 7 levels | Page hierarchy, sections |
| **Link** | ✅ Ready | 3 variants | Navigation, references |

### Design System Benefits
- **Consistency**: All components use semantic tokens
- **Accessibility**: ARIA attributes and focus management included
- **Maintainability**: Centralized token management
- **Scalability**: ITCSS architecture for organized styles

---

## 📱 Platform Configuration

### Claude Desktop
Config location: `%APPDATA%\Claude\claude_desktop_config.json` (Windows)

### Other MCP Clients
See [API.md](API.md) for programmatic usage examples.

---

## ⚡ Testing

### Quick Health Check
```bash
# Windows
test-endpoints.bat

# Unix/Linux/Mac  
bash test-endpoints.sh

# Or via npm
npm test
```

### Manual Testing
```bash
# Test server is running
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' | node build/index.js

# Should return list of 4 tools
```

---

## 🆘 Troubleshooting

### Server Won't Start
1. Check Node.js version: `node --version` (need v16+)
2. Rebuild: `npm run build`
3. Check for TypeScript errors

### Claude Can't Find Server  
1. Verify path in config is absolute
2. Ensure server builds without errors  
3. Restart Claude Desktop

### Empty Token Results
- Use `"all"` for both layer and category parameters
- Check API.md for valid parameter values

---

## 📚 Resources

- **[README.md](README.md)** - Complete documentation
- **[API.md](API.md)** - Technical API reference
- **[test-endpoints.sh](test-endpoints.sh)** - Test all endpoints
- **SCSS Files** - `src/tokens/` contains actual design tokens