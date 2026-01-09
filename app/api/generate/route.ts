import { NextRequest, NextResponse } from 'next/server';
import { generateTravelPlan } from '@/lib/ai';
import { validateInput, TravelInputSchema } from '@/lib/validation';
import { checkRateLimit } from '@/lib/rateLimit';
import { sanitizeInput } from '@/lib/utils';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    // Check if API key is configured
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.startsWith('sk-your-')) {
      return NextResponse.json(
        {
          success: false,
          error: 'OpenAI API key not configured. Please add your API key to .env.local file.',
        },
        { status: 503 }
      );
    }

    // Rate limiting
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const rateLimitResult = checkRateLimit(ip);

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Rate limit exceeded. Please try again later.',
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': rateLimitResult.resetTime.toString(),
          },
        }
      );
    }

    // Parse and validate input
    const body = await request.json();
    const validation = validateInput(TravelInputSchema, body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error,
        },
        { status: 400 }
      );
    }

    const { input, focusMode } = validation.data;

    // Sanitize input
    const sanitizedInput = sanitizeInput(input);

    if (!sanitizedInput || sanitizedInput.length < 10) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please provide meaningful travel notes.',
        },
        { status: 400 }
      );
    }

    // Generate travel plan using AI
    const travelPlan = await generateTravelPlan(sanitizedInput, focusMode);

    return NextResponse.json(
      {
        success: true,
        data: travelPlan,
      },
      {
        headers: {
          'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
          'X-RateLimit-Reset': rateLimitResult.resetTime.toString(),
        },
      }
    );
  } catch (error) {
    console.error('API Error:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}
