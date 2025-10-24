import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
// Your design tokens - in production, load from files
const DESIGN_TOKENS = {
    colors: {
        primary: {
            50: "#e3f2fd",
            100: "#bbdefb",
            500: "#2196f3",
            900: "#0d47a1",
        },
        secondary: {
            50: "#f3e5f5",
            500: "#9c27b0",
            900: "#4a148c",
        },
        neutral: {
            50: "#fafafa",
            500: "#9e9e9e",
            900: "#212121",
        },
    },
    spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
    },
    typography: {
        fontFamily: {
            body: "Inter, system-ui, sans-serif",
            heading: "Poppins, sans-serif",
            mono: "Fira Code, monospace",
        },
        fontSize: {
            xs: "12px",
            sm: "14px",
            md: "16px",
            lg: "18px",
            xl: "24px",
            "2xl": "32px",
        },
    },
    borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        full: "9999px",
    },
};
const COMPONENT_GUIDELINES = {
    button: {
        description: "Interactive button component",
        variants: ["primary", "secondary", "outline", "ghost"],
        sizes: ["sm", "md", "lg"],
        rules: [
            "Always include accessible labels",
            "Use primary variant for main actions",
            "Include loading states for async actions",
            "Minimum touch target of 44x44px",
        ],
        example: `
<Button variant="primary" size="md" onClick={handleClick}>
  Click me
</Button>
    `,
    },
    card: {
        description: "Container component for grouping content",
        variants: ["elevated", "outlined", "filled"],
        rules: [
            "Use consistent padding (md or lg)",
            "Include hover states for interactive cards",
            "Ensure sufficient contrast for text content",
        ],
        example: `
<Card variant="elevated" padding="lg">
  <CardHeader>Title</CardHeader>
  <CardBody>Content goes here</CardBody>
</Card>
    `,
    },
    input: {
        description: "Form input component",
        types: ["text", "email", "password", "number"],
        rules: [
            "Always pair with a label",
            "Include error states and messages",
            "Show focus indicators",
            "Use appropriate input types for better mobile keyboards",
        ],
        example: `
<FormControl isInvalid={hasError}>
  <FormLabel>Email</FormLabel>
  <Input type="email" placeholder="you@example.com" />
  <FormErrorMessage>Email is required</FormErrorMessage>
</FormControl>
    `,
    },
};
const AVAILABLE_COMPONENTS = [
    { name: "Button", source: "custom", chakraBase: "Button" },
    { name: "Card", source: "custom", chakraBase: "Box" },
    { name: "Input", source: "chakra", chakraBase: "Input" },
    { name: "Select", source: "chakra", chakraBase: "Select" },
    { name: "Modal", source: "custom", chakraBase: "Modal" },
    { name: "Tabs", source: "chakra", chakraBase: "Tabs" },
];
// Zod schemas for tool inputs
const GetDesignTokensSchema = z.object({
    category: z
        .enum(["colors", "spacing", "typography", "borderRadius", "all"])
        .optional()
        .default("all"),
});
const GetComponentGuidelinesSchema = z.object({
    componentName: z.string(),
});
const GenerateComponentSchema = z.object({
    componentType: z.string(),
    variant: z.string().optional(),
    props: z.record(z.string(), z.any()).optional(),
    includeAccessibility: z.boolean().optional().default(true),
});
// Create MCP server
const server = new Server({
    name: "design-system-mcp",
    version: "1.0.0",
}, {
    capabilities: {
        tools: {},
        resources: {},
    },
});
// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "get_design_tokens",
                description: "Get design tokens (colors, spacing, typography, etc.) from the design system",
                inputSchema: {
                    type: "object",
                    properties: {
                        category: {
                            type: "string",
                            enum: ["colors", "spacing", "typography", "borderRadius", "all"],
                            description: "Category of tokens to retrieve",
                            default: "all",
                        },
                    },
                },
            },
            {
                name: "get_component_guidelines",
                description: "Get usage guidelines, variants, and examples for a specific component",
                inputSchema: {
                    type: "object",
                    properties: {
                        componentName: {
                            type: "string",
                            description: "Name of the component (e.g., 'button', 'card')",
                        },
                    },
                    required: ["componentName"],
                },
            },
            {
                name: "list_available_components",
                description: "List all available components in the design system, including Chakra UI and custom components",
                inputSchema: {
                    type: "object",
                    properties: {},
                },
            },
            {
                name: "generate_component",
                description: "Generate a React component using the design system tokens and guidelines",
                inputSchema: {
                    type: "object",
                    properties: {
                        componentType: {
                            type: "string",
                            description: "Type of component to generate (e.g., 'button', 'card')",
                        },
                        variant: {
                            type: "string",
                            description: "Component variant",
                        },
                        props: {
                            type: "object",
                            description: "Additional props for the component",
                        },
                        includeAccessibility: {
                            type: "boolean",
                            description: "Include accessibility attributes",
                            default: true,
                        },
                    },
                    required: ["componentType"],
                },
            },
        ],
    };
});
// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        if (name === "get_design_tokens") {
            const { category } = GetDesignTokensSchema.parse(args);
            if (category === "all") {
                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify(DESIGN_TOKENS, null, 2),
                        },
                    ],
                };
            }
            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(DESIGN_TOKENS[category], null, 2),
                    },
                ],
            };
        }
        if (name === "get_component_guidelines") {
            const { componentName } = GetComponentGuidelinesSchema.parse(args);
            const guidelines = COMPONENT_GUIDELINES[componentName.toLowerCase()];
            if (!guidelines) {
                return {
                    content: [
                        {
                            type: "text",
                            text: `No guidelines found for component: ${componentName}. Available components: ${Object.keys(COMPONENT_GUIDELINES).join(", ")}`,
                        },
                    ],
                };
            }
            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(guidelines, null, 2),
                    },
                ],
            };
        }
        if (name === "list_available_components") {
            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(AVAILABLE_COMPONENTS, null, 2),
                    },
                ],
            };
        }
        if (name === "generate_component") {
            const { componentType, variant, props, includeAccessibility } = GenerateComponentSchema.parse(args);
            // Simple component generation logic
            const guidelines = COMPONENT_GUIDELINES[componentType.toLowerCase()];
            if (!guidelines) {
                return {
                    content: [
                        {
                            type: "text",
                            text: `Cannot generate component. No guidelines found for: ${componentType}`,
                        },
                    ],
                };
            }
            const componentCode = `
import React from 'react';
import { ${componentType} } from '@chakra-ui/react';

/**
 * ${guidelines.description}
 * 
 * Available variants: ${guidelines.variants?.join(", ") || guidelines.types?.join(", ") || "N/A"}
 * 
 * Design Guidelines:
 * ${guidelines.rules.map((rule) => `- ${rule}`).join("\n * ")}
 */

interface ${componentType}Props {
  variant?: ${guidelines.variants ? `'${guidelines.variants.join("' | '")}'` : "string"};
  children?: React.ReactNode;
  ${includeAccessibility ? 'ariaLabel?: string;' : ''}
  // Add your props here
}

export const Custom${componentType}: React.FC<${componentType}Props> = ({
  variant = '${variant || guidelines.variants?.[0] || "primary"}',
  children,
  ${includeAccessibility ? 'ariaLabel,' : ''}
  ...rest
}) => {
  return (
    <${componentType}
      variant={variant}
      ${includeAccessibility ? 'aria-label={ariaLabel}' : ''}
      {...rest}
    >
      {children}
    </${componentType}>
  );
};

// Example usage:
${guidelines.example}
      `.trim();
            return {
                content: [
                    {
                        type: "text",
                        text: componentCode,
                    },
                ],
            };
        }
        return {
            content: [
                {
                    type: "text",
                    text: `Unknown tool: ${name}`,
                },
            ],
        };
    }
    catch (error) {
        return {
            content: [
                {
                    type: "text",
                    text: `Error: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            isError: true,
        };
    }
});
// List available resources
server.setRequestHandler(ListResourcesRequestSchema, async () => {
    return {
        resources: [
            {
                uri: "design-system://tokens",
                name: "Design Tokens",
                mimeType: "application/json",
                description: "Complete design system tokens",
            },
            {
                uri: "design-system://guidelines",
                name: "Component Guidelines",
                mimeType: "application/json",
                description: "Guidelines for all components",
            },
        ],
    };
});
// Handle resource reads
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
    const { uri } = request.params;
    if (uri === "design-system://tokens") {
        return {
            contents: [
                {
                    uri,
                    mimeType: "application/json",
                    text: JSON.stringify(DESIGN_TOKENS, null, 2),
                },
            ],
        };
    }
    if (uri === "design-system://guidelines") {
        return {
            contents: [
                {
                    uri,
                    mimeType: "application/json",
                    text: JSON.stringify(COMPONENT_GUIDELINES, null, 2),
                },
            ],
        };
    }
    throw new Error(`Unknown resource: ${uri}`);
});
// Start the server
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Design System MCP Server running on stdio");
}
main().catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
});
