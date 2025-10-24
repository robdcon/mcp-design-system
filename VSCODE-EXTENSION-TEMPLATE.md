# VS Code Extension Template for Macmillan Design System MCP

If you want to create a custom VS Code extension for direct integration:

## package.json (Extension Manifest)
```json
{
  "name": "macmillan-design-system-mcp",
  "displayName": "Macmillan Design System MCP",
  "description": "Direct integration with Macmillan Design System MCP Server",
  "version": "1.0.0",
  "engines": {
    "vscode": "^1.74.0"
  },
  "categories": ["Other"],
  "activationEvents": [
    "onCommand:macmillanDS.getInstructions"
  ],
  "main": "./out/extension.js",
  "contributes": {
    "commands": [
      {
        "command": "macmillanDS.getInstructions",
        "title": "Get Design System Instructions",
        "category": "Macmillan DS"
      },
      {
        "command": "macmillanDS.listTokens",
        "title": "List Design Tokens",
        "category": "Macmillan DS"  
      },
      {
        "command": "macmillanDS.generateComponent",
        "title": "Generate Component",
        "category": "Macmillan DS"
      }
    ],
    "keybindings": [
      {
        "command": "macmillanDS.getInstructions",
        "key": "ctrl+shift+d ctrl+shift+i"
      }
    ],
    "configuration": {
      "title": "Macmillan Design System",
      "properties": {
        "macmillanDS.mcpServerPath": {
          "type": "string",
          "default": "./build/index.js",
          "description": "Path to the MCP server executable"
        }
      }
    }
  },
  "scripts": {
    "compile": "tsc -p ./",
    "watch": "tsc -watch -p ./"
  },
  "devDependencies": {
    "@types/vscode": "^1.74.0",
    "typescript": "^4.9.0"
  }
}
```

## Extension Implementation (src/extension.ts)
```typescript
import * as vscode from 'vscode';
import { spawn } from 'child_process';

export function activate(context: vscode.ExtensionContext) {
  
  const mcpCall = async (method: string, params: any) => {
    const config = vscode.workspace.getConfiguration('macmillanDS');
    const serverPath = config.get('mcpServerPath', './build/index.js');
    
    return new Promise((resolve, reject) => {
      const child = spawn('node', [serverPath]);
      
      const request = {
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call", 
        params: { name: method, arguments: params }
      };
      
      child.stdin.write(JSON.stringify(request) + '\n');
      child.stdin.end();
      
      let output = '';
      child.stdout.on('data', (data) => {
        output += data.toString();
      });
      
      child.on('close', (code) => {
        try {
          const response = JSON.parse(output.split('\n').find(line => line.startsWith('{')));
          resolve(response);
        } catch (error) {
          reject(error);
        }
      });
    });
  };

  // Register commands
  context.subscriptions.push(
    vscode.commands.registerCommand('macmillanDS.getInstructions', async () => {
      try {
        const response = await mcpCall('get_usage_instructions', { format: 'markdown' });
        const panel = vscode.window.createWebviewPanel(
          'dsInstructions',
          'Design System Instructions',
          vscode.ViewColumn.One,
          { enableScripts: true }
        );
        
        panel.webview.html = `
          <html>
            <body>
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; padding: 20px;">
                <pre style="white-space: pre-wrap;">${response.result.content[0].text}</pre>
              </div>
            </body>
          </html>
        `;
      } catch (error) {
        vscode.window.showErrorMessage(`Error: ${error}`);
      }
    })
  );
  
  context.subscriptions.push(
    vscode.commands.registerCommand('macmillanDS.listTokens', async () => {
      try {
        const response = await mcpCall('get_design_tokens', { layer: 'tokens', category: 'colors' });
        const tokens = JSON.parse(response.result.content[0].text);
        
        const quickPick = vscode.window.createQuickPick();
        quickPick.items = Object.keys(tokens.foreground || {}).map(key => ({
          label: `--mac-color-fg-${key}`,
          description: tokens.foreground[key]
        }));
        quickPick.title = 'Design Tokens - Foreground Colors';
        quickPick.show();
        
        quickPick.onDidChangeSelection(([item]) => {
          if (item) {
            vscode.env.clipboard.writeText(item.description);
            vscode.window.showInformationMessage(`Copied ${item.description} to clipboard`);
          }
        });
      } catch (error) {
        vscode.window.showErrorMessage(`Error: ${error}`);
      }
    })
  );
}

export function deactivate() {}
```

This template shows how to create a full VS Code extension that directly integrates with your MCP server.