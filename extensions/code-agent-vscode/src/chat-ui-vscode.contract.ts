export const CHAT_UI_VSCODE_PROTOCOL = 'code-agent.chat-ui';

export const CHAT_UI_VSCODE_MESSAGE_TYPES = {
    buttonClicked: 'button-clicked',
} as const;

export interface ChatUiToVsCodeMessage {
    protocol: typeof CHAT_UI_VSCODE_PROTOCOL;
    version: 1;
    type: typeof CHAT_UI_VSCODE_MESSAGE_TYPES.buttonClicked;
}

export function isChatUiToVsCodeMessage(value: unknown): value is ChatUiToVsCodeMessage {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    const message = value as Partial<ChatUiToVsCodeMessage>;
    return message.protocol === CHAT_UI_VSCODE_PROTOCOL
        && message.version === 1
        && message.type === CHAT_UI_VSCODE_MESSAGE_TYPES.buttonClicked;
}
