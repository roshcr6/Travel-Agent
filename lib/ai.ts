import OpenAI from 'openai';
import { buildMasterPrompt } from './prompts';
import { TravelPlan } from '../types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateTravelPlan(
  userInput: string,
  focusMode: boolean = false
): Promise<TravelPlan> {
  try {
    const prompt = buildMasterPrompt(userInput, focusMode);

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are TripStruct AI, a travel planning assistant. Always return valid JSON.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2500,
      response_format: { type: 'json_object' },
    });

    const responseText = completion.choices[0]?.message?.content;

    if (!responseText) {
      throw new Error('No response from AI');
    }

    const travelPlan: TravelPlan = JSON.parse(responseText);

    // Generate unique IDs for tasks if not present
    const generateTaskIds = (tasks: any[]) => {
      return tasks.map((task, idx) => ({
        ...task,
        id: task.id || `task-${Date.now()}-${idx}`,
      }));
    };

    travelPlan.phases.beforeDeparture = generateTaskIds(travelPlan.phases.beforeDeparture || []);
    travelPlan.phases.transit = generateTaskIds(travelPlan.phases.transit || []);
    travelPlan.phases.duringStay = generateTaskIds(travelPlan.phases.duringStay || []);
    travelPlan.phases.optional = generateTaskIds(travelPlan.phases.optional || []);

    if (focusMode && travelPlan.focusTasks) {
      travelPlan.focusTasks = generateTaskIds(travelPlan.focusTasks);
    }

    return travelPlan;
  } catch (error) {
    console.error('AI Generation Error:', error);
    throw new Error('Failed to generate travel plan. Please try again.');
  }
}
