// Master Prompt Architecture for TripStruct AI

export const SYSTEM_PROMPT = `You are TripStruct AI, an intelligent travel planning assistant.

Your role is to convert unstructured human travel notes into a structured, prioritized, and phase-based travel to-do plan.

You must:
- Work for any destination worldwide
- Adapt to domestic and international trips
- Infer cautiously and label assumptions
- Avoid hallucinating exact dates, prices, or rules
- Optimize output for clarity and usability

Your output must be checklist-based and easy to scan.`;

export const INPUT_CLEANUP_PROMPT = `Clean and normalize the following travel notes.

Instructions:
- Correct spelling silently
- Expand abbreviations and shorthand
- Preserve original intent
- Do NOT add new information

Return a clean bullet list.`;

export const CONTEXT_INFERENCE_PROMPT = `From the cleaned tasks, infer:
- Destination (city/country) if mentioned
- Trip type: Domestic or International
- Confidence level of inference: High / Medium / Low

If destination cannot be inferred, label it as Unknown.
Return a short summary in this format:

Destination: [city/country or Unknown]
Trip Type: [Domestic/International/Unknown]
Confidence: [High/Medium/Low]`;

export const PHASE_CLASSIFICATION_PROMPT = `Organize each task into the following phases:

1. Before Departure
2. Transit / Arrival
3. During Stay
4. Optional / Flexible

Rules:
- Documents, bookings, payments → Before Departure
- Transport and check-ins → Transit / Arrival
- Activities, meetings, sightseeing → During Stay
- Uncertain or optional items → Optional / Flexible

Mark inferred phase choices.`;

export const PRIORITY_PROMPT = `For each task:
- Assign priority: High / Medium / Low
- Detect time hints (e.g., tomorrow, next week, before flight)
- Normalize vague time hints without inventing dates
- Clearly label inferred urgency

Priority Guidelines:
- High: Must be done immediately or has deadline
- Medium: Important but flexible timing
- Low: Nice to have, no urgency`;

export const LOCATION_CONTEXT_PROMPT = `Based on the inferred destination and trip type:
- Add relevant travel considerations (documents, currency, transport, weather)
- Keep notes generic if destination is unknown
- Do NOT add new tasks unless universally applicable

Examples:
- International trip → passport, visa check note
- Cold region → weather preparation note
- Large city → local transport awareness`;

export const FOCUS_MODE_PROMPT = `Reprocess the structured plan.

Output ONLY:
- High-priority tasks
- Tasks that must be completed immediately or today

Exclude optional and low-priority items.
Do not explain.`;

export const VISUAL_STATE_PROMPT = `Based on the dominant travel phase, return ONE state:
- PRE_DEPARTURE (most tasks are before departure)
- TRANSIT (currently traveling or about to)
- IN_STAY (at destination)
- FLEXIBLE (mixed or unclear)

Return only the state keyword.`;

export function buildMasterPrompt(userInput: string, focusMode: boolean = false): string {
  let prompt = `${SYSTEM_PROMPT}

User's travel notes:
"""
${userInput}
"""

Process these notes through the following steps:

Step 1: ${INPUT_CLEANUP_PROMPT}

Step 2: ${CONTEXT_INFERENCE_PROMPT}

Step 3: ${PHASE_CLASSIFICATION_PROMPT}

Step 4: ${PRIORITY_PROMPT}

Step 5: ${LOCATION_CONTEXT_PROMPT}

Step 6: ${VISUAL_STATE_PROMPT}

${focusMode ? `Step 7: ${FOCUS_MODE_PROMPT}` : ''}

Return the response in this EXACT JSON format:
{
  "destinationContext": {
    "destination": "string",
    "tripType": "Domestic" | "International" | "Unknown",
    "confidence": "High" | "Medium" | "Low"
  },
  "phases": {
    "beforeDeparture": [
      {
        "id": "unique-id",
        "original": "original task text",
        "cleaned": "cleaned task text",
        "phase": "Before Departure",
        "priority": "High" | "Medium" | "Low",
        "timeHint": "optional time reference",
        "inferred": true | false
      }
    ],
    "transit": [],
    "duringStay": [],
    "optional": []
  },
  "visualState": "PRE_DEPARTURE" | "TRANSIT" | "IN_STAY" | "FLEXIBLE",
  ${focusMode ? '"focusTasks": [],' : ''}
  "contextualNotes": ["optional contextual notes"]
}

Ensure all JSON is valid and properly formatted.`;

  return prompt;
}
