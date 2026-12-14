import { Component, signal } from '@angular/core';
import {
  CHAT_UI_VSCODE_MESSAGE_TYPES,
  CHAT_UI_VSCODE_PROTOCOL,
  type ChatUiToVsCodeMessage,
} from '../../../../extensions/code-agent-vscode/src/chat-ui-vscode.contract';

interface VsCodeApi {
  postMessage(message: ChatUiToVsCodeMessage): void;
}

type VsCodeWindow = Window & {
  acquireVsCodeApi?: () => VsCodeApi;
};

function getVsCodeApi(): VsCodeApi | undefined {
  return (window as VsCodeWindow).acquireVsCodeApi?.();
}

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('chat-ui');
  private readonly vscodeApi = getVsCodeApi();

  protected onButtonClick(): void {
    if (!this.vscodeApi) {
      console.warn('VS Code API is unavailable outside the extension webview.');
      return;
    }

    const message: ChatUiToVsCodeMessage = {
      protocol: CHAT_UI_VSCODE_PROTOCOL,
      version: 1,
      type: CHAT_UI_VSCODE_MESSAGE_TYPES.buttonClicked,
    };
    this.vscodeApi.postMessage(message);
  }
}
