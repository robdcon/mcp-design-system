# Macmillan Design System MCP Server - API Reference

## Server Information
- **Name**: macmillan-design-system-mcp
- **Version**: 1.0.0
- **Protocol**: Model Context Protocol (MCP)
- **Transport**: stdio

## Available Methods

### Tools

#### `tools/list`
Lists all available tools.

**Request:**
```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/list",
  "params": {}
}
```

#### `tools/call`
Calls a specific tool with parameters.

**Request Schema:**
```json
{
  "jsonrpc": "2.0", 
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "TOOL_NAME",
    "arguments": {
      // Tool-specific arguments
    }
  }
}
```

### Resources

#### `resources/list`
Lists all available resources.

**Request:**
```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "resources/list",
  "params": {}
}
```

#### `resources/read`
Reads a specific resource.

**Request:**
```json
{
  "jsonrpc": "2.0",
  "id": 1, 
  "method": "resources/read",
  "params": {
    "uri": "RESOURCE_URI"
  }
}
```

## Tool Specifications

### 1. get_design_tokens

**Input Schema:**
```typescript
{
  layer?: "settings" | "tokens" | "all" = "all",
  category?: "colors" | "spacing" | "typography" | "radius" | "shadows" | "borders" | "all" = "all"
}
```

**Output:** JSON string containing requested tokens

### 2. get_component_guidelines

**Input Schema:**
```typescript
{
  componentName: string // Required: "button" | "card" | "input" | "heading" | "link"
}
```

**Output:** JSON string containing component guidelines, variants, rules, and examples

### 3. list_available_components

**Input Schema:**
```typescript
{} // No parameters
```

**Output:** JSON array of available components with metadata

### 4. generate_component

**Input Schema:**
```typescript
{
  componentType: string, // Required
  variant?: string,
  props?: Record<string, any>,
  includeAccessibility?: boolean = true
}
```

**Output:** Generated React component code with TypeScript and SCSS

## Resource Specifications

### 1. design-system://tokens
- **MIME Type:** application/json
- **Content:** Complete design system tokens (both settings and tokens layers)

### 2. design-system://guidelines  
- **MIME Type:** application/json
- **Content:** Complete component guidelines for all components

## Token Structure

### Settings Layer (Primitives)
```typescript
interface DesignTokensSettings {
  colors: {
    brand: Record<string, string>;
    neutral: Record<string, string>;
    accent: Record<string, string>;
  };
  spacing: {
    xs: Record<string, string>;
    s: Record<string, string>;
    m: Record<string, string>;
    l: Record<string, string>;
  };
  typography: {
    fontFamily: Record<string, string>;
    fontSize: Record<string, string>;
    fontWeight: Record<string, number>;
    lineHeight: Record<string, string>;
  };
  // ... other categories
}
```

### Tokens Layer (Semantic)
```typescript
interface DesignTokensTokens {
  colors: {
    foreground: Record<string, string>; // CSS custom properties
    background: Record<string, string>;
    border: Record<string, string>;
    elevation: Record<string, string>;
    icon: Record<string, string>;
  };
  spacing: {
    max: Record<string, string>;
    med: Record<string, string>;
    min: Record<string, string>;
    nano: Record<string, string>;
  };
  // ... other categories
}
```

## Component Guidelines Structure

```typescript
interface ComponentGuidelines {
  description: string;
  variants: string[];
  sizes?: string[];
  tokens: {
    fontSize?: string | Record<string, string>;
    fontWeight?: string | Record<string, string>;
    colors?: Record<string, any>;
    // ... other token mappings
  };
  rules: string[];
  example: string; // Code example with CSS implementation
}
```

## Error Handling

All methods follow JSON-RPC 2.0 error handling:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "error": {
    "code": -32000,
    "message": "Error description",
    "data": "Additional error details"
  }
}
```

## Example Usage Patterns

### Get All Color Tokens from Both Layers
```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_design_tokens","arguments":{"category":"colors"}}}' \
  http://localhost:3000
```

### Generate Button with Specific Variant
```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"generate_component","arguments":{"componentType":"button","variant":"hero","includeAccessibility":true}}}' \
  http://localhost:3000
```

### Read Complete Token Resource
```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"resources/read","params":{"uri":"design-system://tokens"}}' \
  http://localhost:3000
```