import * as vscode from 'vscode';
import { readFileSync } from 'node:fs';
import { isChatUiToVsCodeMessage } from './chat-ui-vscode.contract';

class ChatUiWebviewProvider implements vscode.WebviewViewProvider {
    public static readonly viewType = 'code-agent-vscode.chatUi';

    private readonly mediaRoot: vscode.Uri;

    constructor(extensionUri: vscode.Uri) {
        this.mediaRoot = vscode.Uri.joinPath(extensionUri, 'media', 'chat-ui', 'browser');
    }

    resolveWebviewView(webviewView: vscode.WebviewView): void {
        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this.mediaRoot],
        };
        webviewView.webview.html = this.getHtml(webviewView.webview);

        const messageSubscription = webviewView.webview.onDidReceiveMessage((message: unknown) => {
            if (!isChatUiToVsCodeMessage(message)) {
                return;
            }

            void vscode.window.showInformationMessage('Button clicked in Angular chat UI');
        });
        webviewView.onDidDispose(() => messageSubscription.dispose());
    }

    private getHtml(webview: vscode.Webview): string {
        const indexPath = vscode.Uri.joinPath(this.mediaRoot, 'index.html').fsPath;
        const html = readFileSync(indexPath, 'utf8');
        const nonce = getNonce();
        const webviewRoot = webview.asWebviewUri(this.mediaRoot).toString();
        const csp = ["default-src 'none'", `img-src ${webview.cspSource} https: data:`, `style-src ${webview.cspSource} 'unsafe-inline'`, `script-src 'nonce-${nonce}' ${webview.cspSource}`, `font-src ${webview.cspSource}`, `connect-src ${webview.cspSource}`].join('; ');

        return html
            .replace(/<head>/i, `<head>\n<meta http-equiv="Content-Security-Policy" content="${csp}">`)
            .replace(/<base\s+href="[^"]*"[^>]*>/i, `<base href="${webviewRoot}/">`)
            .replace(/<script\b([^>]*)>/gi, `<script nonce="${nonce}"$1>`);
    }
}

function getNonce(): string {
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let nonce = '';
    for (let index = 0; index < 32; index++) {
        nonce += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return nonce;
}

export function activate(context: vscode.ExtensionContext) {
    const chatUiProvider = new ChatUiWebviewProvider(context.extensionUri);
    context.subscriptions.push(vscode.window.registerWebviewViewProvider(ChatUiWebviewProvider.viewType, chatUiProvider));
}

export function deactivate() {}
