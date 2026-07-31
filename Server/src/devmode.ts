export const mockDiagnostics = {
  health: {
    overallScore: 62,
    label: "Fair",
    trend: 8,
  },

  quality: {
    clarity: 55,
    specificity: 35,
    completeness: 45,
    structure: 70,
    reliability: 60,
    ambiguity: 65,
  },

  risks: [
    {
      title: "Missing audience context",
      severity: "High",
      reason:
        "The prompt does not define who the response is intended for, causing the AI to make assumptions.",
    },
    {
      title: "Undefined output format",
      severity: "Medium",
      reason:
        "The prompt does not specify the expected structure, length, or presentation style.",
    },
    {
      title: "Missing constraints",
      severity: "Low",
      reason:
        "Important boundaries may not be considered, leading to unnecessary or irrelevant content.",
    },
  ],

  misinterpretations: [
    {
      interpretation: "Detailed professional response",
      probability: 40,
    },
    {
      interpretation: "Short simple answer",
      probability: 35,
    },
    {
      interpretation: "AI fills missing details",
      probability: 25,
    },
  ],

  assumptions: [
    {
      assumption: "Audience is understood",
      importance: "High",
      shouldClarify: true,
    },
    {
      assumption: "Moderate response length",
      importance: "Medium",
      shouldClarify: true,
    },
    {
      assumption: "Standard response format",
      importance: "Medium",
      shouldClarify: false,
    },
    {
      assumption: "No hidden requirements",
      importance: "High",
      shouldClarify: true,
    },
    {
      assumption: "General knowledge applies",
      importance: "Low",
      shouldClarify: false,
    },
  ],
};

export const mockWorkbench = {
  direction: [
    {
      title: "Primary Objective",
      description: "What should the AI accomplish?",

      selectedOption: "Generate",

      options: [
        {
          title: "Explain",
          subtitle: "Teach a concept",

          tradeOff: [
            "Lower creativity",
            "Less opinionated",
            "Focuses on accuracy",
          ],

          expectedCharacteristics: [
            "Clear explanations",
            "Logical progression",
            "Educational tone",
            "Step-by-step reasoning",
          ],
        },

        {
          title: "Compare",
          subtitle: "Evaluate alternatives",

          tradeOff: [
            "Longer responses",
            "More nuanced",
            "May avoid definitive answers",
          ],

          expectedCharacteristics: [
            "Balanced analysis",
            "Pros and cons",
            "Objective evaluation",
            "Multiple viewpoints",
          ],
        },

        {
          title: "Recommend",
          subtitle: "Suggest the best option",

          tradeOff: [
            "Assumes priorities",
            "Less neutral",
            "Needs more context",
          ],

          expectedCharacteristics: [
            "Actionable advice",
            "Ranked suggestions",
            "Decision-oriented",
            "Practical reasoning",
          ],
        },

        {
          title: "Generate",
          subtitle: "Create original content",

          tradeOff: [
            "Higher variability",
            "Less deterministic",
            "May be less factual",
          ],

          expectedCharacteristics: [
            "Creative output",
            "Original ideas",
            "Flexible thinking",
            "Natural writing",
          ],
        },
      ],
    },

    {
      title: "Target Audience",
      description: "Who is this response for?",

      selectedOption: "Beginner",

      options: [
        {
          title: "Beginner",
          subtitle: "Little prior knowledge",

          tradeOff: [
            "Less technical depth",
            "Slower pace",
            "More explanations",
          ],

          expectedCharacteristics: [
            "Simple language",
            "Defines jargon",
            "Uses analogies",
            "Friendly tone",
          ],
        },

        {
          title: "Student",
          subtitle: "Learning the topic",

          tradeOff: ["Moderate depth", "Some terminology", "Educational focus"],

          expectedCharacteristics: [
            "Examples included",
            "Concept connections",
            "Study-friendly",
            "Structured learning",
          ],
        },

        {
          title: "Professional",
          subtitle: "Industry experience",

          tradeOff: [
            "Assumes knowledge",
            "Less explanation",
            "Higher precision",
          ],

          expectedCharacteristics: [
            "Professional tone",
            "Technical language",
            "Efficient answers",
            "Real-world relevance",
          ],
        },

        {
          title: "Expert",
          subtitle: "Advanced understanding",

          tradeOff: [
            "Minimal guidance",
            "Highly technical",
            "Dense information",
          ],

          expectedCharacteristics: [
            "Advanced concepts",
            "Domain terminology",
            "Deep analysis",
            "Research-level detail",
          ],
        },
      ],
    },

    {
      title: "Reasoning Style",
      description: "How should the AI approach the task?",

      selectedOption: "Analytical",

      options: [
        {
          title: "Analytical",
          subtitle: "Logical evaluation",

          tradeOff: ["Longer reasoning", "Less creativity", "More structured"],

          expectedCharacteristics: [
            "Evidence-based",
            "Logical flow",
            "Objective thinking",
            "Systematic analysis",
          ],
        },

        {
          title: "Creative",
          subtitle: "Novel thinking",

          tradeOff: [
            "Less predictable",
            "May explore tangents",
            "Higher variance",
          ],

          expectedCharacteristics: [
            "Original ideas",
            "Creative analogies",
            "Innovative solutions",
            "Flexible thinking",
          ],
        },

        {
          title: "Critical",
          subtitle: "Challenge assumptions",

          tradeOff: ["Questions inputs", "More cautious", "Can be slower"],

          expectedCharacteristics: [
            "Risk awareness",
            "Identifies flaws",
            "Evidence checking",
            "Alternative viewpoints",
          ],
        },

        {
          title: "Practical",
          subtitle: "Focus on execution",

          tradeOff: ["Less theory", "Less exploration", "Action-oriented"],

          expectedCharacteristics: [
            "Concrete steps",
            "Implementation focus",
            "Actionable advice",
            "Real-world solutions",
          ],
        },
      ],
    },

    {
      title: "Response Depth",
      description: "How comprehensive should the answer be?",

      selectedOption: "Balanced",

      options: [
        {
          title: "Concise",
          subtitle: "Only essentials",

          tradeOff: ["Less context", "Minimal explanation", "May omit details"],

          expectedCharacteristics: [
            "Brief response",
            "Direct answers",
            "High readability",
            "Fast consumption",
          ],
        },

        {
          title: "Balanced",
          subtitle: "Depth with clarity",

          tradeOff: [
            "Moderate length",
            "Selective detail",
            "Balanced coverage",
          ],

          expectedCharacteristics: [
            "Complete answers",
            "Readable structure",
            "Useful examples",
            "Good pacing",
          ],
        },

        {
          title: "Comprehensive",
          subtitle: "Maximum detail",

          tradeOff: ["Longer output", "Higher complexity", "More reading"],

          expectedCharacteristics: [
            "Deep explanations",
            "Extensive coverage",
            "Detailed examples",
            "Comprehensive insights",
          ],
        },

        {
          title: "Research",
          subtitle: "Academic depth",

          tradeOff: ["Very detailed", "Technical language", "Slower to read"],

          expectedCharacteristics: [
            "Research style",
            "Evidence driven",
            "Nuanced discussion",
            "Expert-level depth",
          ],
        },
      ],
    },
  ],

  structure: {
    recommendedFormats: [
      "Step-by-step guide",
      "Markdown report",
      "Bullet points",
      "Executive summary",
      "Table format",
      "JSON output",
    ],

    recommendedStyles: [
      "Concise",
      "Detailed",
      "Evidence-based",
      "Action-oriented",
      "Analytical",
      "Balanced",
    ],
  },

  constraints: [
    {
      title: "Define response length",
      impact: "High",
      reason: "Prevents inconsistent response depth and improves focus.",
      constraint: "Limit the response to approximately 500 words.",
    },
    {
      title: "Specify output format",
      impact: "Medium",
      reason: "Produces a more structured and predictable response.",
      constraint: "Return the answer using Markdown headings.",
    },
    {
      title: "Restrict assumptions",
      impact: "High",
      reason: "Reduces hallucinations by preventing unsupported assumptions.",
      constraint:
        "Do not assume missing information unless explicitly instructed.",
    },
  ],

  examples: [
    {
      title: "Desired Output Style",
      example:
        "Explain concepts using simple language followed by practical examples.",
    },
    {
      title: "Formatting Example",
      example: "Use headings, bullet points, and a short conclusion.",
    },
  ],

  refine: [
    {
      title: "Define the audience",
      followUp: "Who is the intended reader of this response?",
      reason:
        "Audience strongly influences tone, terminology, and explanation depth.",
    },
    {
      title: "Clarify the objective",
      followUp: "What should the AI ultimately help you achieve?",
      reason: "Understanding the end goal improves response relevance.",
    },
    {
      title: "Specify success criteria",
      followUp: "How will you know if the response is successful?",
      reason:
        "Success criteria help the AI optimise towards your expectations.",
    },
  ],
};
