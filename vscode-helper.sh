#!/bin/bash

# Macmillan Design System MCP Server - VS Code Integration Helper
# This script provides quick access to design system instructions and tools from VS Code terminal

echo "🎨 Macmillan Design System MCP Server - VS Code Helper"
echo "===================================================="

show_menu() {
    echo ""
    echo "Available Commands:"
    echo "1) Get Instructions         - Complete server documentation"
    echo "2) List Design Tokens       - All available design tokens"
    echo "3) List Components          - Available components and variants"
    echo "4) Generate Button          - Generate a button component"
    echo "5) Generate Card            - Generate a card component"
    echo "6) Get Component Guidelines - Get guidelines for specific component"
    echo "7) Test All Endpoints       - Run comprehensive tests"
    echo "8) Exit"
    echo ""
}

get_instructions() {
    echo "📖 Getting server instructions..."
    echo '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_usage_instructions","arguments":{"format":"markdown"}}}' | node build/index.js 2>/dev/null
}

list_tokens() {
    echo "🎨 Getting design tokens..."
    echo '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_design_tokens","arguments":{"layer":"tokens","category":"colors"}}}' | node build/index.js 2>/dev/null
}

list_components() {
    echo "🧩 Getting available components..."
    echo '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"list_available_components","arguments":{}}}' | node build/index.js 2>/dev/null
}

generate_button() {
    echo "⚡ Generating button component..."
    echo '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"generate_component","arguments":{"componentType":"button","variant":"primary","includeAccessibility":true}}}' | node build/index.js 2>/dev/null
}

generate_card() {
    echo "🃏 Generating card component..."
    echo '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"generate_component","arguments":{"componentType":"card","variant":"elevated"}}}' | node build/index.js 2>/dev/null
}

get_guidelines() {
    echo "Enter component name (button, card, input, heading, link):"
    read component_name
    echo "📋 Getting guidelines for $component_name..."
    echo "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":\"get_component_guidelines\",\"arguments\":{\"componentName\":\"$component_name\"}}}" | node build/index.js 2>/dev/null
}

test_endpoints() {
    echo "🧪 Running comprehensive endpoint tests..."
    npm test
}

# Check if build directory exists
if [ ! -d "build" ]; then
    echo "❌ Build directory not found. Running npm run build..."
    npm run build
fi

# Main menu loop
while true; do
    show_menu
    echo "Enter your choice (1-8):"
    read choice

    case $choice in
        1) get_instructions ;;
        2) list_tokens ;;
        3) list_components ;;
        4) generate_button ;;
        5) generate_card ;;
        6) get_guidelines ;;
        7) test_endpoints ;;
        8) echo "👋 Goodbye!"; exit 0 ;;
        *) echo "❌ Invalid option. Please choose 1-8." ;;
    esac

    echo ""
    echo "Press Enter to continue..."
    read
done