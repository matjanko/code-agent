import * as vscode from 'vscode';
export function activate(context: vscode.ExtensionContext) {
    const disposable = vscode.commands.registerCommand('code-agent-vscode.helloWorld', () => {
        vscode.window.showInformationMessage('Hello World from code-agent-vscode!');
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}
