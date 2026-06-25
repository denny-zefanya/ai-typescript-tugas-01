import { OpenAIClient } from "@anvia/openai";
import "dotenv/config"

import { tavily } from "@tavily/core"

const openai = new OpenAIClient({
    apiKey: process.env.OPENAI_API_KEY
})

export function getModel(name: string  = "gpt-5.4-nano-2026-03-17"){
    return openai.completionModel(name);
}

export const tavilyClient = tavily({
    apiKey: process.env.TAVILY_API_KEY!
})
