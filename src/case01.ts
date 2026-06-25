import { getModel } from "./utils/utils.js";
import z from "zod";
import { createParsedCompletion, createCompletion } from "@anvia/core";

const customerInput = "Why I was charget twice? Please fix it now";

const PROMPT_INTENT = {
    technical: "You are a technical support engineer. Give concrete debugging steps.",
    billing: "You are a billing support specialist. Ask for account details politely.",
    general: "You ara a general support assistant. Give a short and helpfull answer."
}


const promptIntentSchema = z.object({
    intent: z.enum(["technical", "billing", "general"]),
    reason: z.string(),
});

async function main(prompt: string): Promise<string> {
    const extractedIntent = await createParsedCompletion(getModel(),{
        instructions: "clasify the intent of the user input to route to the right agent.",
        input: `user input: ${prompt}`,
        schema: promptIntentSchema,
    })

    // console.log("Extracted intent: ", extractedIntent.data);
    // console.log(PROMPT_INTENT[extractedIntent.data.intent]);
    return PROMPT_INTENT[extractedIntent.data.intent];
}

async function askLLM(input:string, instructions: string){
    return await createCompletion(getModel(),{
        instructions: instructions, 
        input: input
    })
}


const response = await askLLM(customerInput, await main(customerInput));
console.log("Response: ", response.text);