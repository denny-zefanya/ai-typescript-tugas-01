import z from "zod";
import { createParsedCompletion } from "@anvia/core";
import { getModel, tavilyClient } from "./utils/utils.js";

const companyName = "Bank Central Asia";

const searchResult = await tavilyClient.search(
  `${companyName} company profile official website industry`,
  {
    searchDepth: "basic",
  },
);

const CompanyProfileSchema = z.object({
  name: z.string(),
  website: z.string().describe("Official website URL, or NONE when not found"),
  industry: z.string().describe("Primary industry, or NONE when not found"),
  shortProfile: z.string(),
  sources: z.array(z.string()).describe("URLs used from the search results"),
});

const companyProfile = await createParsedCompletion(getModel(), {
  instructions: `
    Create a short company profile from the search results.
    Return the official website and primary industry when available.
    If a field is not supported by the search results, return NONE for that field.
    Keep the profile to one or two sentences.
  `,
  input: `Company name: ${companyName}

Search results:
${JSON.stringify(searchResult.results)}`,
  schema: CompanyProfileSchema,
});

console.log(companyProfile.data);