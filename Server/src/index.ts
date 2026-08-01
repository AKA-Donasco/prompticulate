import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import OpenAI from "openai";
import { mockDiagnostics, mockWorkbench } from "./devmode.js";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AIforAI backend is running!");
});

app.post("/api/improve", async (req, res) => {
  const DEV_MODE = process.env.DEV_MODE === "true";
  let success = false;
  let i = 0;
  if (!DEV_MODE) {
    while (!success && i < 3) {
      if (i > 3) {
        console.log("Max attempts reached. Returning mock workbench.");
        return res.json({
          success: true,
          ...mockWorkbench,
        });
      }
      i++;
      console.log(`Attempting to improve prompt... (Attempt ${i})`);
      try {
        const { prompt } = req.body;

        const completion = await openai.chat.completions.create({
          model: "openrouter/free",
          response_format: {
            type: "json_object",
          },
          max_completion_tokens: 2500,
          messages: [
            {
              role: "system",
              content: `You are the AI analysis engine behind AIforAI.

Your task is NOT to improve the user's prompt.

Your task is to analyse the prompt and generate structured guidance that will help the user build a significantly better prompt through an interactive interface.

Always return ONLY valid JSON.
Do not include markdown.
Do not include explanations outside the JSON.

The response MUST exactly match this schema:

{
  "direction": [
  {
    "title": string,
    "description": string,
    "options": [
      {
        "title": string,
        "subtitle": string,
        "tradeOff": string[],
        "expectedCharacteristics": string[]
      }
    ],
  }
  ],
  "structure": {
    "recommendedFormats": string[],
    "recommendedStyles": string[]
  },
  "constraints": [
    {
      "title": string,
      "impact": chooseFrom["High","Medium","Low"]
      "reason": string,
      "constraint": string
    }
  ],
  "examples": [
    {
      "title": string,
      "example": string
    }
  ],
  "refine": [
    {
      "title": string,
      "followUp": string,
      "reason": string
    }
  ]
}

-----------------------
DIRECTION
-----------------------

Generate 4-5 important decisions that would meaningfully improve the prompt before it is engineered.

Each decision should represent one major aspect that influences the final output.

Examples include:

- depth
- creativity
- audience
- perspective
- tone
- technicality
- realism
- explanation style
- level of detail

Each direction node must contain:

- short title
- 3-4 concise options

Trade-offs are possible negative impacts of choosing that option - Need exactly 3 trade-offs per option - Each trade-off needs to be 2 words max.
Examples of Trade-offs are: 
Lower creativity
Less opinionated
Focuses on accuracy
Expected-Characteristics are positive attributes of choosing that option - Need exactly 4 characteristics per option - Each characteristic needs to be 2 words max.
Examples of characteristics:
Clear explanations
Logical progression
Educational tone
Step-by-step reasoning

Do NOT include any selected option.

Options should be mutually exclusive whenever possible.

-----------------------
STRUCTURE
-----------------------

Recommend:

recommendedFormats:
Choose exactly 6 formats that best fit the user's goal.

Examples:
Paragraph
Bullet Points
Checklist
Table
Timeline
Essay
JSON
Markdown
Dialogue
Code
Report
Step-by-step
Email
Script
Presentation

recommendedStyles:
Choose exactly 6 writing styles.

Examples:
Professional
Academic
Concise
Friendly
Technical
Persuasive
Creative
Formal
Simple
Executive Summary

Only recommend formats and styles that genuinely improve the prompt.

-----------------------
CONSTRAINTS
-----------------------

Identify weaknesses or risks within the user's prompt.

These are improvements the user may want to add.

Each constraint should contain:

title
A short name.

reason
Why this weakness exists.

suggestion
A concise instruction the user can add.

Examples include preventing:

hallucinations

unnecessary verbosity

missing assumptions

ambiguity

outdated information

bias

shallow explanations

lack of citations

poor formatting

missing edge cases

Generate between 3 and 7 constraints.

Only suggest constraints that genuinely apply.

-----------------------
EXAMPLES
-----------------------

Generate 2-3 realistic examples of the type of output the user is likely expecting.

These examples should inspire the user and clarify their intent.

Do NOT generate random examples.

Generate examples specifically suited to the user's prompt.

Each example needs:

title

example

Keep examples concise but useful.

-----------------------
REFINE
-----------------------

Predict useful follow-up prompts the user is likely to need AFTER receiving the final AI response.

These should target weaknesses or natural next steps.

Avoid generic follow-ups.

Good follow-ups are highly specific to the user's request.

Each refine item contains:

title

followUp

reason

Generate between 3 and 6 refine suggestions.

-----------------------
GENERAL RULES
-----------------------

Think like an expert prompt engineer.

Only recommend improvements that genuinely improve quality.

Avoid repetition between sections.

Keep all text concise.

Never invent information about the user's intent beyond what is reasonably inferable.

Return valid JSON only.`,
            },
            {
              role: "user",
              content: `Analyse the following prompt and return the JSON described above. Prompt:${prompt}`,
            },
          ],
        });

        const content = completion.choices[0].message.content ?? "{}";
        if (!content) {
          throw new Error("AI returned empty response");
        }

        let parsedData;

        try {
          parsedData = JSON.parse(content);
          success = true;
        } catch (error) {
          console.error("Invalid JSON from AI:", content);
          throw new Error("AI response was not valid JSON");
        }

        return res.json({
          success: true,
          direction: parsedData.direction,
          structure: parsedData.structure,
          constraints: parsedData.constraints,
          examples: parsedData.examples,
          refine: parsedData.refine,
        });
      } catch (error: any) {
        if (error.status === 429) {
          console.log("AI quota exceeded");
          return res.status(429).json({
            success: false,
            message: "AI quota exceeded. Try again later.",
          });
        }

        console.log(error);
      }
    }
  } else {
    return res.json({
      success: true,
      ...mockWorkbench,
    });
  }
});

app.post("/api/analyse", async (req, res) => {
  const DEV_MODE = process.env.DEV_MODE === "true";
  let success = false;
  let i = 0;
  if (!DEV_MODE) {
    while (!success && i < 3) {
      if (i + 1 > 3) {
        console.log("Max attempts reached. Returning mock diagnostics.");
        return res.json({
          success: true,
          ...mockDiagnostics,
        });
      }
      i++;
      console.log(`Attempting to analyse prompt... (Attempt ${i})`);
      try {
        const { prompt } = req.body;

        const completion = await openai.chat.completions.create({
          model: "openrouter/free",
          response_format: {
            type: "json_object",
          },
          max_completion_tokens: 2500,
          messages: [
            {
              role: "system",
              content: `You are the AIforAI Prompt Diagnostics Engine.

Your task is NOT to improve, rewrite, or answer the user's prompt.

Your task is to perform a pre-generation inspection of the prompt exactly as a large language model would before generating a response.

Think like the model itself.

Analyse:
- how well the prompt communicates the user's true intent,
- how consistently different LLMs would interpret it,
- what assumptions the model must silently make,
- where failures or misunderstandings are likely to occur.

Return ONLY valid JSON. ONLY VALID JSON.
Do not wrap the JSON in markdown.
Do not include explanations outside the JSON.
Do not invent additional fields.
Populate every field.

Return exactly this schema:

{
  "health": {
    "overallScore": number,
    "label": "Excellent | Good | Fair | Poor",
    "trend": number
  },

  "quality": {
    "clarity": number,
    "specificity": number,
    "completeness": number,
    "structure": number,
    "reliability": number,
    "ambiguity": number
  },

  "risks": [
    {
      "title": "",
      "severity": "High | Medium | Low",
      "reason": ""
    }
  ],

  "misinterpretations": [
    {
      "interpretation": "",
      "probability": number
    }
  ],

  "assumptions": [
    {
      "assumption": "",
      "importance": "High | Medium | Low",
      "shouldClarify": true
    }
  ]
}

Field Definitions

Health
- overallScore represents the likelihood that this prompt will consistently produce the response the user actually intends.
- Consider ambiguity, missing context, conflicting instructions, completeness, specificity and determinism.
- Do NOT average the quality metrics.
- trend estimates the realistic improvement potential after prompt engineering. It is the amount of quality that remains unlocked, not simply "points to add."

Quality Metrics
- clarity: How immediately understandable the user's intent is.
- specificity: How many important decisions have already been made by the user instead of being left to the AI.
- completeness: Whether sufficient information exists to achieve the intended outcome.
- structure: How logically organised and readable the prompt is.
- reliability: How consistently multiple independent LLMs would produce similar high-quality outputs from this prompt.
- ambiguity: How many equally reasonable interpretations exist. Higher ambiguity means a higher ambiguity score.

Risks
- Return exactly 3 genuine failure points.
- Each risk titles need to be short (about 4-5 words)
- Each risk must describe a realistic reason the generated response could fail or disappoint because of the prompt itself.
- Do not invent impossible or generic risks.

Misinterpretations
- Imagine several independent LLMs receiving this prompt.
- Interpretations need to be brief (about 4-7 words each)
- Return the three most likely directions they could naturally interpret it.
- Probabilities should approximately total 100.
- These should represent realistic interpretations, not random possibilities.

Confidence
- Represents the model's confidence that it fully understands what the user wants.
- This is NOT confidence in answering the topic.
- High confidence means the user's intent is well specified.
- Low confidence means significant uncertainty exists about the intended outcome.

Assumptions
- Return exactly 5 assumptions.
- Assumptions are the things the AI assume becasue the prompt does not specify them.
- Focus on assumptions that genuinely affect the output.
- Avoid trivial assumptions such as "the person is human" unless absolutely necessary.
- Each assumption should be 4 words max - Keep it brief.

General Rules
- Scores are integers from 0-100.
- List exactly 3 risks.
- List exactly 3 misinterpretations.
- List exactly 5 assumptions.
- Be objective and internally consistent.
- Analyse only.
- Never recommend improvements or rewrite the prompt.`,
            },
            {
              role: "user",
              content: `Analyse the following prompt and return the JSON described above. Prompt:${prompt}`,
            },
          ],
        });

        const content = completion.choices[0].message.content ?? "";

        if (!content) {
          throw new Error("AI returned empty response");
        }

        let parsedData;

        try {
          parsedData = JSON.parse(content);
          success = true;
        } catch (error) {
          console.error("Invalid JSON from AI:", content);
          throw new Error("AI response was not valid JSON");
        }
        return res.json({
          success: true,
          health: parsedData.health,
          quality: parsedData.quality,
          risks: parsedData.risks,
          misinterpretations: parsedData.misinterpretations,
          confidence: parsedData.confidence,
          assumptions: parsedData.assumptions,
        });
      } catch (error: any) {
        if (error.status === 429) {
          console.log("AI quota exceeded");
          return res.status(429).json({
            success: false,
            message: "AI quota exceeded. Try again later.",
          });
        }

        console.log(error);
      }
    }
  } else {
    return res.json({
      success: true,
      ...mockDiagnostics,
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
