# 🎯 VS Code Integration Guide - Macmillan Design System MCP Server

Your code editor can access the MCP server instructions in several ways:

## 🚀 **Immediate Access Methods**

### **1. VS Code Tasks** (Ready Now!)
- **Access**: `Ctrl+Shift+P` → "Tasks: Run Task"
- **Available Tasks**:
  - `Get Design System Instructions` - Complete documentation
  - `List All Design Tokens` - All available tokens
  - `List Available Components` - Component catalog
  - `Generate Button Component` - Create React button
  - `Test All MCP Endpoints` - Comprehensive testing

### **2. VS Code Terminal Helper** (Interactive Menu)
```bash
# Run in VS Code terminal
./vscode-helper.sh
```
- Interactive menu with 8 options
- Direct access to all MCP server capabilities
- Built-in error handling and formatting

### **3. Code Snippets** (Quick Commands)
- Type `mcp-instructions` in any file → Tab → Get command for instructions
- Type `mcp-tokens` → Tab → Get command for design tokens  
- Type `mcp-generate` → Tab → Get command for component generation

## 🔧 **VS Code Extensions** (Install & Configure)

### **Recommended Extensions:**
1. **Cline (Claude Dev)** - `saoudrizwan.claude-dev`
   - Full MCP support with AI assistance
   - Autonomous coding capabilities
   
2. **MCP Explorer** - `moonolgerdai.mcp-explorer`
   - Discover and manage MCP servers
   - Perfect for server discovery

3. **Copilot MCP** - `automatalabs.copilot-mcp`
   - GitHub Copilot integration with MCP
   - Search and manage MCP servers

### **Installation:**
```bash
# Install via VS Code Marketplace or
code --install-extension saoudrizwan.claude-dev
code --install-extension moonolgerdai.mcp-explorer
```

## 📁 **VS Code Workspace Setup** (Pre-configured!)

Open `mcp-design-system.code-workspace` to get:
- ✅ Pre-configured MCP server settings
- ✅ Recommended extensions
- ✅ Task definitions
- ✅ Snippets and shortcuts

## 🎮 **Usage Examples**

### **Get Instructions Instantly:**
1. **Via Task**: `Ctrl+Shift+P` → "Tasks: Run Task" → "Get Design System Instructions"
2. **Via Terminal**: `./vscode-helper.sh` → Option 1
3. **Via Snippet**: Type `mcp-instructions` → Tab → Copy command → Run in terminal

### **Generate Component:**
1. **Via Task**: `Ctrl+Shift+P` → "Tasks: Run Task" → "Generate Button Component"  
2. **Via Terminal Helper**: `./vscode-helper.sh` → Option 4
3. **Via MCP Extension**: Use Cline extension with natural language

### **Access Design Tokens:**
1. **Via Task**: Run "List All Design Tokens" task
2. **Via Terminal**: `./vscode-helper.sh` → Option 2
3. **Direct Command**: Use provided snippets for specific token queries

## 💡 **Self-Discovery Feature**

**The key advantage**: Your MCP server is self-documenting! Any method above will give you:
- Complete API documentation
- Usage examples  
- Available endpoints
- Component guidelines
- Setup instructions

## 🔥 **Quick Setup (30 seconds)**

1. **Open workspace**: `code mcp-design-system.code-workspace`
2. **Install recommended extensions** (VS Code will prompt)
3. **Run helper**: `./vscode-helper.sh` in terminal
4. **Choose option 1** to get complete instructions

## 🎯 **For Different Workflows**

### **Frontend Developers**:
- Use **Tasks** for quick token/component access
- Install **Cline** for AI-assisted development
- Use **snippets** for rapid command access

### **Design System Maintainers**:  
- Use **Terminal Helper** for comprehensive testing
- Use **Tasks** for documentation generation
- Install **MCP Explorer** for server management

### **AI-Assisted Development**:
- Install **Cline** or **Copilot MCP**
- Configure MCP server in extension settings
- Use natural language queries with AI

---

**🎉 Your VS Code environment is now fully integrated with the Macmillan Design System MCP Server!**

All methods provide instant access to instructions, so you never need external documentation.