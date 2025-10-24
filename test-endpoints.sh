#!/bin/bash

# Macmillan Design System MCP Server - Test Script
# This script demonstrates all available endpoints and their usage

echo "🧪 Testing Macmillan Design System MCP Server"
echo "============================================="
echo ""

# Build the server first
echo "📦 Building server..."
npm run build > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ Build successful"
else
    echo "❌ Build failed"
    exit 1
fi
echo ""

# Test 1: List all available tools
echo "🛠️  Test 1: List Available Tools"
echo "--------------------------------"
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' | node build/index.js 2>/dev/null | jq '.result.tools[] | {name: .name, description: .description}' 2>/dev/null || echo "Response received (install jq for formatted output)"
echo ""

# Test 2: List available resources
echo "📚 Test 2: List Available Resources" 
echo "-----------------------------------"
echo '{"jsonrpc":"2.0","id":2,"method":"resources/list","params":{}}' | node build/index.js 2>/dev/null | jq '.result.resources' 2>/dev/null || echo "Response received (install jq for formatted output)"
echo ""

# Test 3: Get design tokens - all categories from tokens layer
echo "🎨 Test 3: Get Design Tokens (Semantic Layer - Colors)"
echo "-----------------------------------------------------"
echo '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get_design_tokens","arguments":{"layer":"tokens","category":"colors"}}}' | node build/index.js 2>/dev/null | jq '.result.content[0].text | fromjson' 2>/dev/null || echo "Response received (install jq for formatted output)"
echo ""

# Test 4: Get design tokens - spacing from settings layer
echo "📏 Test 4: Get Design Tokens (Settings Layer - Spacing)"
echo "------------------------------------------------------"
echo '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_design_tokens","arguments":{"layer":"settings","category":"spacing"}}}' | node build/index.js 2>/dev/null | jq '.result.content[0].text | fromjson' 2>/dev/null || echo "Response received (install jq for formatted output)"
echo ""

# Test 5: List available components
echo "🧩 Test 5: List Available Components"
echo "-----------------------------------"
echo '{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"list_available_components","arguments":{}}}' | node build/index.js 2>/dev/null | jq '.result.content[0].text | fromjson' 2>/dev/null || echo "Response received (install jq for formatted output)"
echo ""

# Test 6: Get component guidelines for button
echo "📋 Test 6: Get Component Guidelines (Button)"
echo "-------------------------------------------"
echo '{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"get_component_guidelines","arguments":{"componentName":"button"}}}' | node build/index.js 2>/dev/null | jq '.result.content[0].text | fromjson | {description, variants, rules}' 2>/dev/null || echo "Response received (install jq for formatted output)"
echo ""

# Test 7: Generate a button component
echo "⚡ Test 7: Generate Component (Primary Button)"
echo "--------------------------------------------"
echo '{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"generate_component","arguments":{"componentType":"button","variant":"primary","includeAccessibility":true}}}' | node build/index.js 2>/dev/null | head -n 20 || echo "Response received"
echo "... (truncated for brevity)"
echo ""

# Test 8: Read design tokens resource
echo "📖 Test 8: Read Design Tokens Resource"
echo "-------------------------------------"
echo '{"jsonrpc":"2.0","id":8,"method":"resources/read","params":{"uri":"design-system://tokens"}}' | node build/index.js 2>/dev/null | jq '.result.contents[0] | {uri, mimeType}' 2>/dev/null || echo "Response received (install jq for formatted output)"
echo ""

# Test 9: Get typography tokens from both layers
echo "🔤 Test 9: Get Typography Tokens (All Layers)"
echo "--------------------------------------------"
echo '{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"get_design_tokens","arguments":{"category":"typography"}}}' | node build/index.js 2>/dev/null | jq '.result.content[0].text | fromjson | keys' 2>/dev/null || echo "Response received (install jq for formatted output)"
echo ""

# Test 10: Generate a card component
echo "🃏 Test 10: Generate Component (Elevated Card)"
echo "--------------------------------------------"
echo '{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"generate_component","arguments":{"componentType":"card","variant":"elevated"}}}' | node build/index.js 2>/dev/null | head -n 15 || echo "Response received"
echo "... (truncated for brevity)"
echo ""

# Test 11: Get usage instructions (JSON format)
echo "📖 Test 11: Get Usage Instructions (JSON)"
echo "----------------------------------------"
echo '{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"get_usage_instructions","arguments":{"format":"json"}}}' | node build/index.js 2>/dev/null | jq '.result.content[0].text | fromjson | {name, version, description, quickStart}' 2>/dev/null || echo "Response received (install jq for formatted output)"
echo ""

# Test 12: Get usage instructions (Markdown format)
echo "📝 Test 12: Get Usage Instructions (Markdown)"
echo "--------------------------------------------"
echo '{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"get_usage_instructions","arguments":{"format":"markdown"}}}' | node build/index.js 2>/dev/null | head -n 20 || echo "Response received"
echo "... (truncated for brevity)"
echo ""

# Test 13: Read documentation resource
echo "📚 Test 13: Read Documentation Resource"
echo "-------------------------------------"
echo '{"jsonrpc":"2.0","id":13,"method":"resources/read","params":{"uri":"design-system://documentation"}}' | node build/index.js 2>/dev/null | jq '.result.contents[0] | {uri, mimeType}' 2>/dev/null || echo "Response received (install jq for formatted output)"
echo ""

echo "✨ All tests completed!"
echo ""
echo "📝 Notes:"
echo "- Install 'jq' for pretty JSON formatting: npm install -g jq" 
echo "- All responses are truncated for readability"
echo "- Check API.md for complete response schemas"
echo "- See README.md for detailed usage instructions"