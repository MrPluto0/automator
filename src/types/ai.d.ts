import { ChatCompletionCreateParamsBase } from "openai/resources/chat/completions.js"

export interface ChatParams extends Omit<ChatCompletionCreateParamsBase, "messages" | "model" | "stream"> {
    prompt: string
    model?: string
    thinking?: boolean
}