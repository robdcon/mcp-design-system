import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
// Design tokens based on the ITCSS structure in your tokens folder
const DESIGN_TOKENS = {
    // Settings layer - primitive tokens (from settings/*.scss)
    settings: {
        colors: {
            // Primary colors
            brand: {
                5: "#E5FAEB",
                20: "#AAEFC0",
                40: "#01D664",
                70: "#008A26",
                90: "#006E1E"
            },
            neutral: {
                white: "#FFFFFF",
                black: "#000000",
                gray10: "#F1F4F2",
                gray30: "#DDDDDD",
                gray40: "#B5B5B5",
                gray50: "#909090",
                gray60: "#767676",
                gray80: "#454545"
            },
            accent: {
                red70: "#DD0F0F",
                blue70: "#1500FF"
            }
        },
        spacing: {
            // Primitive spacing tokens
            xs: {
                1: "0.25rem", // 4px
                2: "0.5rem", // 8px  
                3: "0.75rem", // 12px
                4: "1rem" // 16px
            },
            s: {
                1: "1.5rem", // 24px
                2: "2rem", // 32px
                3: "2.5rem", // 40px
                4: "3rem" // 48px
            },
            m: {
                1: "3.5rem", // 56px
                2: "4rem", // 64px
                3: "4.5rem", // 72px
                4: "5rem" // 80px
            },
            l: {
                1: "5.5rem", // 88px
                2: "6rem", // 96px
                3: "6.5rem", // 104px
                4: "7rem" // 112px
            }
        },
        typography: {
            fontFamily: {
                regular: '"Macmillan Cera Pro Regular", Arial, sans-serif',
                bold: '"Macmillan Cera Pro Bold", Arial, sans-serif',
                black: '"Macmillan Cera Pro Black", Arial, sans-serif',
                body: '"Helvetica", "Arial", sans-serif',
                icons: '"Macmillan Icons"'
            },
            fontSize: {
                xs: "0.875rem", // 14px
                s: "1rem", // 16px
                m: "1.25rem", // 20px
                l1: "1.5rem", // 24px
                l2: "1.75rem", // 28px
                l3: "2rem", // 32px
                xl1: "2.25rem", // 36px
                xl2: "3rem" // 48px
            },
            fontWeight: {
                regular: 400,
                bold: 700,
                black: 900
            },
            lineHeight: {
                s: "1rem",
                m1: "1.25rem",
                m2: "1.5rem",
                m3: "1.75rem",
                l1: "2rem",
                l2: "2.25rem",
                l3: "3rem"
            }
        },
        borders: {
            width: {
                s: "1px",
                m: "2px"
            }
        },
        radius: {
            s: "4px",
            m: "8px",
            l: "12px"
        },
        shadows: {
            l1: "0px 0px 12px 0px",
            l2: "0px 4px 12px 0px"
        }
    },
    // Tokens layer - semantic tokens mapped from CSS custom properties
    tokens: {
        colors: {
            // Semantic foreground colors
            foreground: {
                hero: "var(--mac-color-fg-hero)",
                hero2: "var(--mac-color-fg-hero-2)",
                accent: "var(--mac-color-fg-accent)",
                invert: "var(--mac-color-fg-invert)",
                primary: "var(--mac-color-fg-primary)",
                secondary: "var(--mac-color-fg-secondary)",
                tertiary: "var(--mac-color-fg-tertiary)",
                error: "var(--mac-color-fg-error)"
            },
            // Semantic background colors
            background: {
                1: "var(--mac-color-bg-1)",
                2: "var(--mac-color-bg-2)",
                3: "var(--mac-color-bg-3)",
                4: "var(--mac-color-bg-4)",
                5: "var(--mac-color-bg-5)",
                invert1: "var(--mac-color-bg-invert-1)",
                invert2: "var(--mac-color-bg-invert-2)",
                invert3: "var(--mac-color-bg-invert-3)",
                invert4: "var(--mac-color-bg-invert-4)",
                invert5: "var(--mac-color-bg-invert-5)",
                accent: "var(--mac-color-bg-accent)"
            },
            // Semantic border colors
            border: {
                lightest: "var(--mac-color-border-lightest)",
                light: "var(--mac-color-border-light)",
                dark: "var(--mac-color-border-dark)",
                darkest: "var(--mac-color-border-darkest)",
                error: "var(--mac-color-border-error)",
                focus: "var(--mac-color-border-focus)",
                hero: "var(--mac-color-border-hero)"
            },
            // Semantic elevation colors
            elevation: {
                primary: "var(--mac-color-elevation-primary)",
                secondary: "var(--mac-color-elevation-secondary)"
            },
            // Icon colors
            icon: {
                primary: "var(--icon-primary)",
                secondary: "var(--icon-secondary)"
            }
        },
        spacing: {
            // Semantic spacing tokens
            max: {
                1: "var(--mac-spacing-max1)",
                2: "var(--mac-spacing-max2)",
                3: "var(--mac-spacing-max3)",
                4: "var(--mac-spacing-max4)"
            },
            med: {
                1: "var(--mac-spacing-med1)",
                2: "var(--mac-spacing-med2)",
                3: "var(--mac-spacing-med3)",
                4: "var(--mac-spacing-med4)"
            },
            min: {
                1: "var(--mac-spacing-min1)",
                2: "var(--mac-spacing-min2)",
                3: "var(--mac-spacing-min3)",
                4: "var(--mac-spacing-min4)"
            },
            nano: {
                1: "var(--mac-spacing-nano1)",
                2: "var(--mac-spacing-nano2)",
                3: "var(--mac-spacing-nano3)",
                4: "var(--mac-spacing-nano4)"
            }
        },
        typography: {
            fontFamily: {
                regular: "var(--mac-fontfamily-regular)",
                bold: "var(--mac-fontfamily-bold)",
                black: "var(--mac-fontfamily-black)",
                body: "var(--mac-fontfamily-body)",
                icons: "var(--mac-fontfamily-icons)"
            },
            fontSize: {
                // Headings
                heading: {
                    h1: "var(--mac-fontsize-hs1)",
                    h2: "var(--mac-fontsize-hs2)",
                    h3: "var(--mac-fontsize-hs3)",
                    h4: "var(--mac-fontsize-hs4)",
                    h5: "var(--mac-fontsize-hs5)",
                    h6: "var(--mac-fontsize-hs6)",
                    h7: "var(--mac-fontsize-hs7)"
                },
                // Body text
                body: {
                    lead1: "var(--mac-fontsize-ld1)",
                    lead2: "var(--mac-fontsize-ld2)",
                    base1: "var(--mac-fontsize-bs1)",
                    base2: "var(--mac-fontsize-bs2)",
                    base3: "var(--mac-fontsize-bs3)"
                },
                // UI elements
                button: "var(--mac-fontsize-btn)",
                link: {
                    large: "var(--mac-fontsize-link-l)",
                    medium: "var(--mac-fontsize-link-m)",
                    small: "var(--mac-fontsize-link-s)",
                    xsmall: "var(--mac-fontsize-link-xs)"
                },
                form: {
                    medium: "var(--mac-fontsize-form-m)",
                    small: "var(--mac-fontsize-form-s)"
                }
            },
            lineHeight: {
                // Headings
                heading: {
                    h1: "var(--mac-lineheight-hs1)",
                    h2: "var(--mac-lineheight-hs2)",
                    h3: "var(--mac-lineheight-hs3)",
                    h4: "var(--mac-lineheight-hs4)",
                    h5: "var(--mac-lineheight-hs5)",
                    h6: "var(--mac-lineheight-hs6)",
                    h7: "var(--mac-lineheight-hs7)"
                },
                // Body text
                body: {
                    lead1: "var(--mac-lineheight-ld1)",
                    lead2: "var(--mac-lineheight-ld2)",
                    base1: "var(--mac-lineheight-bs1)",
                    base2: "var(--mac-lineheight-bs2)",
                    base3: "var(--mac-lineheight-bs3)"
                },
                // UI elements
                button: "var(--mac-lineheight-btn)",
                link: {
                    large: "var(--mac-lineheight-link-l)",
                    medium: "var(--mac-lineheight-link-m)",
                    small: "var(--mac-lineheight-link-s)",
                    xsmall: "var(--mac-lineheight-link-xs)"
                },
                form: {
                    medium: "var(--mac-lineheight-form-m)",
                    small: "var(--mac-lineheight-form-s)"
                }
            },
            fontWeight: {
                // Headings
                heading: {
                    strong: "var(--mac-fontweight-hs-strong)",
                    heavy: "var(--mac-fontweight-hs-heavy)"
                },
                // Body text  
                body: {
                    lead: "var(--mac-fontweight-ld)",
                    base: "var(--mac-fontweight-bs)"
                },
                // UI elements
                button: "var(--mac-fontweight-btn)",
                link: {
                    regular: "var(--mac-fontweight-link-regular)",
                    strong: "var(--mac-fontweight-link-strong)"
                },
                form: {
                    regular: "var(--mac-fontweight-form-regular)",
                    strong: "var(--mac-fontweight-form-strong)"
                }
            }
        },
        radius: {
            max: "var(--mac-radius-max)",
            med: "var(--mac-radius-med)",
            min: "var(--mac-radius-min)"
        },
        shadows: {
            low: "var(--mac-shadow-low)",
            high: "var(--mac-shadow-high)"
        },
        borders: {
            primary: "var(--mac-border-s)",
            secondary: "var(--mac-border-m)"
        }
    }
};
const COMPONENT_GUIDELINES = {
    button: {
        description: "Interactive button component following Macmillan design standards",
        variants: ["primary", "secondary", "outline", "ghost", "hero"],
        sizes: ["small", "medium", "large"],
        tokens: {
            fontSize: "var(--mac-fontsize-btn)",
            fontWeight: "var(--mac-fontweight-btn)",
            lineHeight: "var(--mac-lineheight-btn)",
            fontFamily: "var(--mac-fontfamily-bold)",
            borderRadius: "var(--mac-radius-med)",
            padding: {
                small: "var(--mac-spacing-nano2) var(--mac-spacing-nano4)",
                medium: "var(--mac-spacing-nano3) var(--mac-spacing-min1)",
                large: "var(--mac-spacing-nano4) var(--mac-spacing-min2)"
            },
            colors: {
                primary: {
                    background: "var(--mac-color-bg-invert-1)",
                    text: "var(--mac-color-fg-invert)",
                    border: "var(--mac-color-border-hero)"
                },
                secondary: {
                    background: "var(--mac-color-bg-2)",
                    text: "var(--mac-color-fg-primary)",
                    border: "var(--mac-color-border-dark)"
                }
            }
        },
        rules: [
            "Always include accessible labels and ARIA attributes",
            "Use primary variant for main actions, secondary for supporting actions",
            "Include loading and disabled states for all variants",
            "Minimum touch target of 44x44px for mobile accessibility",
            "Use semantic color tokens for consistent theming",
            "Apply focus styles using --mac-color-border-focus token"
        ],
        example: `
<Button 
  variant="primary" 
  size="medium"
  className="mac-button"
  onClick={handleClick}
  aria-label="Submit form"
>
  Submit
</Button>

// CSS Implementation
.mac-button {
  font-size: var(--mac-fontsize-btn);
  font-weight: var(--mac-fontweight-btn);
  font-family: var(--mac-fontfamily-bold);
  border-radius: var(--mac-radius-med);
  padding: var(--mac-spacing-nano3) var(--mac-spacing-min1);
  
  &.primary {
    background: var(--mac-color-bg-invert-1);
    color: var(--mac-color-fg-invert);
    border: var(--mac-border-s) solid var(--mac-color-border-hero);
  }
  
  &:focus {
    border-color: var(--mac-color-border-focus);
    box-shadow: var(--mac-shadow-low);
  }
}
    `,
    },
    card: {
        description: "Container component for grouping related content with consistent spacing and elevation",
        variants: ["elevated", "outlined", "filled", "hero"],
        tokens: {
            borderRadius: "var(--mac-radius-med)",
            padding: {
                small: "var(--mac-spacing-min1)",
                medium: "var(--mac-spacing-min2)",
                large: "var(--mac-spacing-min3)"
            },
            colors: {
                elevated: {
                    background: "var(--mac-color-bg-1)",
                    border: "transparent",
                    shadow: "var(--mac-shadow-low)"
                },
                outlined: {
                    background: "var(--mac-color-bg-1)",
                    border: "var(--mac-color-border-light)",
                    shadow: "none"
                },
                hero: {
                    background: "var(--mac-color-bg-4)",
                    border: "var(--mac-color-border-hero)",
                    shadow: "var(--mac-shadow-high)"
                }
            }
        },
        rules: [
            "Use consistent padding tokens (min1, min2, or min3)",
            "Include hover states for interactive cards using elevation tokens",
            "Ensure sufficient contrast using semantic color tokens",
            "Use hero variant sparingly for featured content",
            "Maintain consistent border-radius across variants"
        ],
        example: `
<Card variant="elevated" padding="medium" className="mac-card">
  <CardHeader className="mac-card__header">
    <h3 className="mac-heading-h3">Card Title</h3>
  </CardHeader>
  <CardBody className="mac-card__body">
    <p className="mac-body-text">Content goes here with proper semantic tokens.</p>
  </CardBody>
</Card>

// CSS Implementation  
.mac-card {
  border-radius: var(--mac-radius-med);
  
  &.elevated {
    background: var(--mac-color-bg-1);
    box-shadow: var(--mac-shadow-low);
    border: none;
  }
  
  &.medium {
    padding: var(--mac-spacing-min2);
  }
  
  &:hover {
    box-shadow: var(--mac-shadow-high);
  }
}
    `,
    },
    input: {
        description: "Form input component with consistent styling and accessibility features",
        types: ["text", "email", "password", "number", "textarea", "select"],
        tokens: {
            fontSize: {
                medium: "var(--mac-fontsize-form-m)",
                small: "var(--mac-fontsize-form-s)"
            },
            fontFamily: "var(--mac-fontfamily-body)",
            fontWeight: "var(--mac-fontweight-form-regular)",
            lineHeight: {
                medium: "var(--mac-lineheight-form-m)",
                small: "var(--mac-lineheight-form-s)"
            },
            borderRadius: "var(--mac-radius-min)",
            padding: "var(--mac-spacing-nano3) var(--mac-spacing-nano4)",
            colors: {
                default: {
                    background: "var(--mac-color-bg-1)",
                    text: "var(--mac-color-fg-primary)",
                    border: "var(--mac-color-border-light)",
                    placeholder: "var(--mac-color-fg-secondary)"
                },
                focus: {
                    border: "var(--mac-color-border-focus)",
                    shadow: "var(--mac-shadow-low)"
                },
                error: {
                    border: "var(--mac-color-border-error)",
                    text: "var(--mac-color-fg-error)"
                }
            }
        },
        rules: [
            "Always pair with a properly associated label element",
            "Include error states with semantic error tokens",
            "Show clear focus indicators using focus border token",
            "Use appropriate input types for enhanced mobile keyboards",
            "Provide helpful placeholder text and validation messages",
            "Ensure minimum touch target size on mobile devices"
        ],
        example: `
<FormControl isInvalid={hasError} className="mac-form-control">
  <FormLabel className="mac-form-label">Email Address</FormLabel>
  <Input 
    type="email" 
    placeholder="you@example.com"
    className="mac-input"
    aria-describedby="email-error"
  />
  <FormErrorMessage id="email-error" className="mac-form-error">
    Please enter a valid email address
  </FormErrorMessage>
</FormControl>

// CSS Implementation
.mac-input {
  font-size: var(--mac-fontsize-form-m);
  font-family: var(--mac-fontfamily-body);
  font-weight: var(--mac-fontweight-form-regular);
  line-height: var(--mac-lineheight-form-m);
  border-radius: var(--mac-radius-min);
  padding: var(--mac-spacing-nano3) var(--mac-spacing-nano4);
  background: var(--mac-color-bg-1);
  color: var(--mac-color-fg-primary);
  border: var(--mac-border-s) solid var(--mac-color-border-light);
  
  &:focus {
    border-color: var(--mac-color-border-focus);
    box-shadow: var(--mac-shadow-low);
    outline: none;
  }
  
  &.error {
    border-color: var(--mac-color-border-error);
  }
  
  &::placeholder {
    color: var(--mac-color-fg-secondary);
  }
}

.mac-form-error {
  color: var(--mac-color-fg-error);
  font-size: var(--mac-fontsize-form-s);
}
    `,
    },
    heading: {
        description: "Hierarchical heading components following typography scale",
        variants: ["h1", "h2", "h3", "h4", "h5", "h6", "h7"],
        tokens: {
            fontSize: {
                h1: "var(--mac-fontsize-hs1)",
                h2: "var(--mac-fontsize-hs2)",
                h3: "var(--mac-fontsize-hs3)",
                h4: "var(--mac-fontsize-hs4)",
                h5: "var(--mac-fontsize-hs5)",
                h6: "var(--mac-fontsize-hs6)",
                h7: "var(--mac-fontsize-hs7)"
            },
            lineHeight: {
                h1: "var(--mac-lineheight-hs1)",
                h2: "var(--mac-lineheight-hs2)",
                h3: "var(--mac-lineheight-hs3)",
                h4: "var(--mac-lineheight-hs4)",
                h5: "var(--mac-lineheight-hs5)",
                h6: "var(--mac-lineheight-hs6)",
                h7: "var(--mac-lineheight-hs7)"
            },
            fontWeight: {
                strong: "var(--mac-fontweight-hs-strong)",
                heavy: "var(--mac-fontweight-hs-heavy)"
            },
            fontFamily: "var(--mac-fontfamily-bold)",
            colors: {
                default: "var(--mac-color-fg-primary)",
                hero: "var(--mac-color-fg-hero)",
                accent: "var(--mac-color-fg-accent)"
            }
        },
        rules: [
            "Maintain proper heading hierarchy (h1 > h2 > h3, etc.)",
            "Use semantic HTML heading elements for accessibility",
            "Choose appropriate font weight (strong or heavy) based on context",
            "Apply consistent spacing using semantic spacing tokens",
            "Use hero color for primary headings, accent for special emphasis"
        ],
        example: `
<h1 className="mac-heading mac-heading--h1 mac-heading--hero">
  Primary Page Heading
</h1>

<h2 className="mac-heading mac-heading--h2">
  Section Heading  
</h2>

// CSS Implementation
.mac-heading {
  font-family: var(--mac-fontfamily-bold);
  color: var(--mac-color-fg-primary);
  margin-bottom: var(--mac-spacing-min1);
  
  &--h1 {
    font-size: var(--mac-fontsize-hs1);
    line-height: var(--mac-lineheight-hs1);
    font-weight: var(--mac-fontweight-hs-heavy);
  }
  
  &--h2 {
    font-size: var(--mac-fontsize-hs2);
    line-height: var(--mac-lineheight-hs2);
    font-weight: var(--mac-fontweight-hs-strong);
  }
  
  &--hero {
    color: var(--mac-color-fg-hero);
  }
  
  &--accent {
    color: var(--mac-color-fg-accent);
  }
}
    `,
    },
    link: {
        description: "Styled link component with hover and focus states",
        variants: ["default", "hero", "button-style"],
        sizes: ["large", "medium", "small", "xsmall"],
        tokens: {
            fontSize: {
                large: "var(--mac-fontsize-link-l)",
                medium: "var(--mac-fontsize-link-m)",
                small: "var(--mac-fontsize-link-s)",
                xsmall: "var(--mac-fontsize-link-xs)"
            },
            lineHeight: {
                large: "var(--mac-lineheight-link-l)",
                medium: "var(--mac-lineheight-link-m)",
                small: "var(--mac-lineheight-link-s)",
                xsmall: "var(--mac-lineheight-link-xs)"
            },
            fontWeight: {
                regular: "var(--mac-fontweight-link-regular)",
                strong: "var(--mac-fontweight-link-strong)"
            },
            colors: {
                default: "var(--mac-color-fg-primary)",
                hero: "var(--mac-color-fg-hero)",
                visited: "var(--mac-color-fg-secondary)",
                hover: "var(--mac-color-fg-accent)",
                focus: "var(--mac-color-border-focus)"
            }
        },
        rules: [
            "Include clear hover and focus states for accessibility",
            "Use underlines for text links, avoid for button-style links",
            "Provide sufficient color contrast in all states",
            "Use hero color for primary navigation and important links",
            "Include visited state styling where appropriate"
        ],
        example: `
<a href="/about" className="mac-link mac-link--medium mac-link--hero">
  Learn More
</a>

// CSS Implementation
.mac-link {
  color: var(--mac-color-fg-primary);
  text-decoration: underline;
  font-weight: var(--mac-fontweight-link-regular);
  
  &--medium {
    font-size: var(--mac-fontsize-link-m);
    line-height: var(--mac-lineheight-link-m);
  }
  
  &--hero {
    color: var(--mac-color-fg-hero);
    font-weight: var(--mac-fontweight-link-strong);
  }
  
  &:hover {
    color: var(--mac-color-fg-accent);
    text-decoration-thickness: 2px;
  }
  
  &:focus {
    outline: 2px solid var(--mac-color-border-focus);
    outline-offset: 2px;
  }
  
  &:visited {
    color: var(--mac-color-fg-secondary);
  }
}
    `,
    }
};
const AVAILABLE_COMPONENTS = [
    {
        name: "Button",
        source: "macmillan-design-system",
        description: "Interactive button with semantic tokens",
        variants: ["primary", "secondary", "outline", "ghost", "hero"],
        sizes: ["small", "medium", "large"]
    },
    {
        name: "Card",
        source: "macmillan-design-system",
        description: "Container for grouping content with elevation",
        variants: ["elevated", "outlined", "filled", "hero"]
    },
    {
        name: "Input",
        source: "macmillan-design-system",
        description: "Form input with validation states",
        types: ["text", "email", "password", "number", "textarea", "select"]
    },
    {
        name: "Heading",
        source: "macmillan-design-system",
        description: "Hierarchical heading components",
        variants: ["h1", "h2", "h3", "h4", "h5", "h6", "h7"]
    },
    {
        name: "Link",
        source: "macmillan-design-system",
        description: "Styled link component with states",
        variants: ["default", "hero", "button-style"],
        sizes: ["large", "medium", "small", "xsmall"]
    },
    {
        name: "Icon",
        source: "macmillan-design-system",
        description: "Icon component using Macmillan Icons font",
        variants: ["primary", "secondary"]
    },
    {
        name: "Section",
        source: "macmillan-design-system",
        description: "Page section with semantic spacing",
        variants: ["default", "hero", "contained"]
    }
];
// Server usage instructions and documentation
const SERVER_DOCUMENTATION = {
    name: "Macmillan Design System MCP Server",
    version: "1.0.0",
    description: "MCP server providing access to Macmillan Design System tokens, components, and guidelines following ITCSS architecture.",
    quickStart: {
        description: "Get started with the Macmillan Design System MCP Server",
        steps: [
            "1. List available tools: Use tools/list method to see all capabilities",
            "2. Get design tokens: Use get_design_tokens with layer='tokens' for semantic tokens or layer='settings' for primitives",
            "3. Explore components: Use list_available_components to see what's available",
            "4. Get component guidelines: Use get_component_guidelines with componentName to learn usage patterns",
            "5. Generate components: Use generate_component to create React components with TypeScript and SCSS"
        ]
    },
    architecture: {
        name: "ITCSS (Inverted Triangle CSS)",
        description: "The design system follows ITCSS methodology with two main layers:",
        layers: {
            settings: {
                description: "Primitive design tokens - raw values from SCSS variables",
                examples: ["Brand colors (brand5, brand20, etc.)", "Spacing primitives (xs1-4, s1-4, m1-4, l1-4)", "Typography primitives (font families, sizes, weights)"]
            },
            tokens: {
                description: "Semantic design tokens - mapped to CSS custom properties for use in components",
                examples: ["Foreground colors (var(--mac-color-fg-*))", "Background colors (var(--mac-color-bg-*))", "Spacing tokens (var(--mac-spacing-*))"]
            }
        }
    },
    commonUseCases: [
        {
            task: "Get all color tokens",
            method: "get_design_tokens",
            params: { layer: "tokens", category: "colors" },
            description: "Retrieve semantic color tokens for component styling"
        },
        {
            task: "Generate a button component",
            method: "generate_component",
            params: { componentType: "button", variant: "primary", includeAccessibility: true },
            description: "Create a React button component with TypeScript interface and SCSS styles"
        },
        {
            task: "Get typography guidelines",
            method: "get_component_guidelines",
            params: { componentName: "heading" },
            description: "Learn about heading hierarchy, font sizes, and usage rules"
        },
        {
            task: "List all components",
            method: "list_available_components",
            params: {},
            description: "See all available components with their variants and descriptions"
        }
    ],
    availableTools: [
        {
            name: "get_design_tokens",
            description: "Retrieve design tokens by layer (settings/tokens) and category (colors/spacing/etc.)",
            parameters: ["layer (optional): settings|tokens|all", "category (optional): colors|spacing|typography|radius|shadows|borders|all"]
        },
        {
            name: "get_component_guidelines",
            description: "Get comprehensive usage guidelines for a specific component",
            parameters: ["componentName (required): button|card|input|heading|link"]
        },
        {
            name: "list_available_components",
            description: "List all components with variants, sizes, and descriptions",
            parameters: ["None"]
        },
        {
            name: "generate_component",
            description: "Generate React component with TypeScript and SCSS using design tokens",
            parameters: ["componentType (required)", "variant (optional)", "props (optional)", "includeAccessibility (optional, default: true)"]
        },
        {
            name: "get_usage_instructions",
            description: "Get comprehensive documentation and usage instructions for this MCP server",
            parameters: ["None"]
        }
    ],
    availableResources: [
        {
            uri: "design-system://tokens",
            description: "Complete design system tokens (both layers) in JSON format"
        },
        {
            uri: "design-system://guidelines",
            description: "Complete component guidelines in JSON format"
        },
        {
            uri: "design-system://documentation",
            description: "Complete server documentation including setup and usage instructions"
        }
    ],
    clientSetup: {
        description: "How to configure MCP clients to use this server",
        claudeDesktop: {
            configFile: "claude_desktop_config.json",
            locations: {
                windows: String.raw `%APPDATA%\Claude\claude_desktop_config.json`,
                macos: "~/Library/Application Support/Claude/claude_desktop_config.json",
                linux: "~/.config/Claude/claude_desktop_config.json"
            },
            configuration: {
                mcpServers: {
                    "macmillan-design-system": {
                        command: "node",
                        args: ["path/to/mcp-design-system/build/index.js"],
                        env: {}
                    }
                }
            }
        }
    },
    examples: {
        jsonRpcRequests: [
            {
                description: "List all available tools",
                request: {
                    jsonrpc: "2.0",
                    id: 1,
                    method: "tools/list",
                    params: {}
                }
            },
            {
                description: "Get semantic color tokens",
                request: {
                    jsonrpc: "2.0",
                    id: 1,
                    method: "tools/call",
                    params: {
                        name: "get_design_tokens",
                        arguments: { layer: "tokens", category: "colors" }
                    }
                }
            },
            {
                description: "Generate a primary button",
                request: {
                    jsonrpc: "2.0",
                    id: 1,
                    method: "tools/call",
                    params: {
                        name: "generate_component",
                        arguments: { componentType: "button", variant: "primary" }
                    }
                }
            }
        ]
    }
};
// Zod schemas for tool inputs
const GetDesignTokensSchema = z.object({
    layer: z
        .enum(["settings", "tokens", "all"])
        .optional()
        .default("all"),
    category: z
        .enum(["colors", "spacing", "typography", "radius", "shadows", "borders", "all"])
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
const GetUsageInstructionsSchema = z.object({
    format: z.enum(["json", "markdown"]).optional().default("json"),
});
// Create MCP server
const server = new Server({
    name: "macmillan-design-system-mcp",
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
                description: "Get design tokens from the Macmillan design system following ITCSS architecture. Settings layer contains primitive tokens, tokens layer contains semantic tokens mapped to CSS custom properties.",
                inputSchema: {
                    type: "object",
                    properties: {
                        layer: {
                            type: "string",
                            enum: ["settings", "tokens", "all"],
                            description: "ITCSS layer - settings (primitives) or tokens (semantic)",
                            default: "all",
                        },
                        category: {
                            type: "string",
                            enum: ["colors", "spacing", "typography", "radius", "shadows", "borders", "all"],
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
            {
                name: "get_usage_instructions",
                description: "Get comprehensive documentation and usage instructions for this MCP server, including setup, available tools, and examples",
                inputSchema: {
                    type: "object",
                    properties: {
                        format: {
                            type: "string",
                            enum: ["json", "markdown"],
                            description: "Output format for the documentation",
                            default: "json",
                        },
                    },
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
            const { layer, category } = GetDesignTokensSchema.parse(args);
            if (layer === "all" && category === "all") {
                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify(DESIGN_TOKENS, null, 2),
                        },
                    ],
                };
            }
            if (layer === "all" && category !== "all") {
                // Return category from both layers
                const result = {
                    settings: DESIGN_TOKENS.settings[category],
                    tokens: DESIGN_TOKENS.tokens[category]
                };
                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            if (layer !== "all" && category === "all") {
                // Return all categories from specific layer
                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify(DESIGN_TOKENS[layer], null, 2),
                        },
                    ],
                };
            }
            // Return specific category from specific layer
            const layerData = DESIGN_TOKENS[layer];
            const categoryData = layerData[category];
            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(categoryData, null, 2),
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
            // Get component guidelines
            const guidelines = COMPONENT_GUIDELINES[componentType.toLowerCase()];
            if (!guidelines) {
                return {
                    content: [
                        {
                            type: "text",
                            text: `Cannot generate component. No guidelines found for: ${componentType}. Available components: ${Object.keys(COMPONENT_GUIDELINES).join(", ")}`,
                        },
                    ],
                };
            }
            const availableVariants = guidelines.variants || guidelines.types || [];
            const defaultVariant = variant || availableVariants[0] || "default";
            const componentTokens = guidelines.tokens || {};
            const componentCode = `
import React from 'react';
import './mac-${componentType.toLowerCase()}.scss'; // Import component styles

/**
 * ${guidelines.description}
 * 
 * Available variants: ${availableVariants.join(", ")}
 * ${guidelines.sizes ? `Available sizes: ${guidelines.sizes.join(", ")}` : ''}
 * 
 * Design Guidelines:
 * ${guidelines.rules.map((rule) => `- ${rule}`).join("\n * ")}
 * 
 * Design Tokens Used:
 * ${Object.keys(componentTokens).map((key) => `- ${key}: See component tokens for values`).join("\n * ")}
 */

interface Mac${componentType}Props {
  variant?: ${availableVariants.length > 0 ? `'${availableVariants.join("' | '")}'` : "string"};
  ${guidelines.sizes ? `size?: '${guidelines.sizes.join("' | '")}';` : ''}
  children?: React.ReactNode;
  className?: string;
  ${includeAccessibility ? 'ariaLabel?: string;' : ''}
  ${componentType.toLowerCase() === 'input' ? 'type?: string; placeholder?: string; value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;' : ''}
  ${componentType.toLowerCase() === 'link' ? 'href?: string;' : ''}
  ${componentType.toLowerCase() === 'button' ? 'onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void; disabled?: boolean;' : ''}
}

export const Mac${componentType}: React.FC<Mac${componentType}Props> = ({
  variant = '${defaultVariant}',
  ${guidelines.sizes ? `size = '${guidelines.sizes?.[1] || guidelines.sizes?.[0] || 'medium'}',` : ''}
  children,
  className = '',
  ${includeAccessibility ? 'ariaLabel,' : ''}
  ${componentType.toLowerCase() === 'input' ? 'type = "text", placeholder, value, onChange,' : ''}
  ${componentType.toLowerCase() === 'link' ? 'href = "#",' : ''}
  ${componentType.toLowerCase() === 'button' ? 'onClick, disabled = false,' : ''}
  ...rest
}) => {
  const baseClass = 'mac-${componentType.toLowerCase()}';
  const classes = [
    baseClass,
    \`\${baseClass}--\${variant}\`,
    ${guidelines.sizes ? '`${baseClass}--${size}`,' : ''}
    className
  ].filter(Boolean).join(' ');

  ${componentType.toLowerCase() === 'button' ? `
  return (
    <button
      className={classes}
      onClick={onClick}
      disabled={disabled}
      ${includeAccessibility ? 'aria-label={ariaLabel}' : ''}
      {...rest}
    >
      {children}
    </button>
  );` : ''}
  ${componentType.toLowerCase() === 'input' ? `
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={classes}
      ${includeAccessibility ? 'aria-label={ariaLabel}' : ''}
      {...rest}
    />
  );` : ''}
  ${componentType.toLowerCase() === 'link' ? `
  return (
    <a
      href={href}
      className={classes}
      ${includeAccessibility ? 'aria-label={ariaLabel}' : ''}
      {...rest}
    >
      {children}
    </a>
  );` : ''}
  ${componentType.toLowerCase() === 'heading' ? `
  const HeadingTag = variant as keyof JSX.IntrinsicElements;
  return (
    <HeadingTag
      className={classes}
      ${includeAccessibility ? 'aria-label={ariaLabel}' : ''}
      {...rest}
    >
      {children}
    </HeadingTag>
  );` : ''}
  ${!['button', 'input', 'link', 'heading'].includes(componentType.toLowerCase()) ? `
  return (
    <div
      className={classes}
      ${includeAccessibility ? 'aria-label={ariaLabel}' : ''}
      {...rest}
    >
      {children}
    </div>
  );` : ''}
};

// SCSS Implementation (save as mac-${componentType.toLowerCase()}.scss)
/*
${guidelines.example.includes('// CSS Implementation') ?
                guidelines.example.split('// CSS Implementation')[1].trim() :
                `
.mac-${componentType.toLowerCase()} {
  /* Add your component styles using semantic tokens */
  /* Example: color: var(--mac-color-fg-primary); */
}
`}
*/

// Example usage:
${guidelines.example.split('//')[0].trim()}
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
        if (name === "get_usage_instructions") {
            const { format } = GetUsageInstructionsSchema.parse(args);
            if (format === "markdown") {
                // Return markdown formatted documentation
                const markdownDoc = `# ${SERVER_DOCUMENTATION.name}

${SERVER_DOCUMENTATION.description}

## Quick Start
${SERVER_DOCUMENTATION.quickStart.description}

${SERVER_DOCUMENTATION.quickStart.steps.map(step => `${step}`).join('\n')}

## Architecture: ${SERVER_DOCUMENTATION.architecture.name}
${SERVER_DOCUMENTATION.architecture.description}

### Settings Layer
${SERVER_DOCUMENTATION.architecture.layers.settings.description}
- ${SERVER_DOCUMENTATION.architecture.layers.settings.examples.join('\n- ')}

### Tokens Layer  
${SERVER_DOCUMENTATION.architecture.layers.tokens.description}
- ${SERVER_DOCUMENTATION.architecture.layers.tokens.examples.join('\n- ')}

## Available Tools
${SERVER_DOCUMENTATION.availableTools.map(tool => `### ${tool.name}\n${tool.description}\n**Parameters:** ${tool.parameters.join(', ')}`).join('\n\n')}

## Available Resources
${SERVER_DOCUMENTATION.availableResources.map(resource => `- **${resource.uri}**: ${resource.description}`).join('\n')}

## Client Setup (Claude Desktop)
Add this to your \`claude_desktop_config.json\`:
\`\`\`json
${JSON.stringify(SERVER_DOCUMENTATION.clientSetup.claudeDesktop.configuration, null, 2)}
\`\`\`

**Config locations:**
- Windows: ${SERVER_DOCUMENTATION.clientSetup.claudeDesktop.locations.windows}
- macOS: ${SERVER_DOCUMENTATION.clientSetup.claudeDesktop.locations.macos}
- Linux: ${SERVER_DOCUMENTATION.clientSetup.claudeDesktop.locations.linux}

## Common Use Cases
${SERVER_DOCUMENTATION.commonUseCases.map(useCase => `### ${useCase.task}\n**Method:** \`${useCase.method}\`\n**Params:** \`${JSON.stringify(useCase.params)}\`\n${useCase.description}`).join('\n\n')}

## Example JSON-RPC Requests
${SERVER_DOCUMENTATION.examples.jsonRpcRequests.map(example => `### ${example.description}\n\`\`\`json\n${JSON.stringify(example.request, null, 2)}\n\`\`\``).join('\n\n')}
        `;
                return {
                    content: [
                        {
                            type: "text",
                            text: markdownDoc,
                        },
                    ],
                };
            }
            // Default JSON format
            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(SERVER_DOCUMENTATION, null, 2),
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
            {
                uri: "design-system://documentation",
                name: "Server Documentation",
                mimeType: "application/json",
                description: "Complete documentation and usage instructions for this MCP server",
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
    if (uri === "design-system://documentation") {
        return {
            contents: [
                {
                    uri,
                    mimeType: "application/json",
                    text: JSON.stringify(SERVER_DOCUMENTATION, null, 2),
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
    console.error("Macmillan Design System MCP Server running on stdio");
}
main().catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
});
