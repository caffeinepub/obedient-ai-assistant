import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    content: string;
    role: Variant_user_assistant;
}
export enum Variant_user_assistant {
    user = "user",
    assistant = "assistant"
}
export interface backendInterface {
    addAssistantMessage(content: string): Promise<void>;
    addUserMessage(content: string): Promise<void>;
    clearConversation(): Promise<void>;
    getConversationHistory(): Promise<Array<Message>>;
}
