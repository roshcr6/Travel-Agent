# 🔌 API Documentation

TripStruct AI API Reference

---

## Base URL

**Development:** `http://localhost:3000/api`  
**Production:** `https://your-domain.vercel.app/api`

---

## Authentication

No authentication required for public endpoints (rate-limited by IP).

For production, consider adding API key authentication:
```typescript
headers: {
  'X-API-Key': 'your-api-key'
}
```

---

## Endpoints

### POST /api/generate

Generate a structured travel plan from unstructured notes.

#### Request

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "input": "string (10-5000 characters, required)",
  "focusMode": "boolean (optional, default: false)"
}
```

**Example:**
```json
{
  "input": "need to book tokyo flight next week, pack winter clothes, visit shibuya crossing",
  "focusMode": false
}
```

#### Response

**Success (200):**
```json
{
  "success": true,
  "data": {
    "destinationContext": {
      "destination": "Tokyo, Japan",
      "tripType": "International",
      "confidence": "High"
    },
    "phases": {
      "beforeDeparture": [
        {
          "id": "task-1736464920123-0",
          "original": "need to book tokyo flight",
          "cleaned": "Book Tokyo flight",
          "phase": "Before Departure",
          "priority": "High",
          "timeHint": "next week",
          "inferred": false,
          "completed": false
        }
      ],
      "transit": [],
      "duringStay": [
        {
          "id": "task-1736464920123-1",
          "original": "visit shibuya crossing",
          "cleaned": "Visit Shibuya Crossing",
          "phase": "During Stay",
          "priority": "Medium",
          "inferred": false,
          "completed": false
        }
      ],
      "optional": []
    },
    "visualState": "PRE_DEPARTURE",
    "contextualNotes": [
      "International travel requires passport verification",
      "Consider purchasing JR Pass for transportation"
    ]
  }
}
```

**Headers:**
```
X-RateLimit-Remaining: 9
X-RateLimit-Reset: 1736464980000
```

**Error (400 - Bad Request):**
```json
{
  "success": false,
  "error": "Please provide more details about your trip"
}
```

**Error (429 - Rate Limit):**
```json
{
  "success": false,
  "error": "Rate limit exceeded. Please try again later."
}
```

**Headers:**
```
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 1736464980000
```

**Error (500 - Server Error):**
```json
{
  "success": false,
  "error": "Failed to generate travel plan. Please try again."
}
```

---

## Rate Limiting

**Default Limits:**
- 10 requests per minute per IP
- Window: 60 seconds

**Headers:**
- `X-RateLimit-Remaining`: Requests remaining in current window
- `X-RateLimit-Reset`: Unix timestamp when window resets

**Customization:**

Edit `.env.local`:
```env
RATE_LIMIT_MAX_REQUESTS=20
RATE_LIMIT_WINDOW_MS=60000
```

---

## Data Models

### TravelPlan

```typescript
interface TravelPlan {
  destinationContext: DestinationContext;
  phases: {
    beforeDeparture: Task[];
    transit: Task[];
    duringStay: Task[];
    optional: Task[];
  };
  visualState: TravelPhase;
  focusTasks?: Task[];
  contextualNotes?: string[];
}
```

### DestinationContext

```typescript
interface DestinationContext {
  destination: string;        // "Tokyo, Japan" | "Unknown"
  tripType: TripType;          // "Domestic" | "International" | "Unknown"
  confidence: 'High' | 'Medium' | 'Low';
}
```

### Task

```typescript
interface Task {
  id: string;                  // Unique identifier
  original: string;            // Original user input
  cleaned: string;             // Normalized text
  phase: string;               // "Before Departure" | "Transit / Arrival" | etc.
  priority: Priority;          // "High" | "Medium" | "Low"
  timeHint?: string;           // Optional time reference
  inferred: boolean;           // Was this auto-classified?
  completed?: boolean;         // UI state (not persisted)
}
```

### TravelPhase

```typescript
type TravelPhase = 
  | 'PRE_DEPARTURE'   // Most tasks before travel
  | 'TRANSIT'         // Currently traveling
  | 'IN_STAY'         // At destination
  | 'FLEXIBLE';       // Mixed or unclear
```

---

## Error Codes

| Code | Meaning | Action |
|------|---------|--------|
| 400 | Bad Request | Check input validation |
| 429 | Rate Limit Exceeded | Wait 60 seconds |
| 500 | Server Error | Retry request |
| 503 | Service Unavailable | Check API provider status |

---

## Examples

### cURL

```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "input": "paris trip next month, book hotel, visit eiffel tower, try croissants",
    "focusMode": false
  }'
```

### JavaScript (fetch)

```javascript
const response = await fetch('/api/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    input: 'tokyo trip next week, flight, hotel, shibuya',
    focusMode: false,
  }),
});

const result = await response.json();

if (result.success) {
  console.log('Travel Plan:', result.data);
} else {
  console.error('Error:', result.error);
}
```

### Python (requests)

```python
import requests

url = 'http://localhost:3000/api/generate'
payload = {
    'input': 'dubai trip, book flight, currency exchange, visit burj khalifa',
    'focusMode': False
}

response = requests.post(url, json=payload)
data = response.json()

if data['success']:
    print('Travel Plan:', data['data'])
else:
    print('Error:', data['error'])
```

### TypeScript (typed)

```typescript
import { APIRequest, APIResponse } from '@/types';

async function generateTravelPlan(input: string): Promise<APIResponse> {
  const request: APIRequest = {
    input,
    focusMode: false,
  };

  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  return await response.json();
}

// Usage
const result = await generateTravelPlan('london trip, book tickets, visit museums');
if (result.success) {
  console.log(result.data);
}
```

---

## Validation Rules

### Input

- **Type:** String
- **Min Length:** 10 characters
- **Max Length:** 5000 characters
- **Required:** Yes
- **Sanitization:** Auto-applied (XSS protection)

### Focus Mode

- **Type:** Boolean
- **Default:** false
- **Required:** No

---

## AI Processing Pipeline

When you call `/api/generate`, here's what happens:

1. **Input Validation** (Zod schema)
2. **Rate Limit Check** (IP-based)
3. **Input Sanitization** (Remove XSS vectors)
4. **AI Generation** (9-stage prompt)
   - Cleanup
   - Context inference
   - Phase classification
   - Priority assignment
   - Location context
   - Visual state mapping
   - Focus mode (if enabled)
5. **Response Formatting** (JSON structure)
6. **ID Generation** (Unique task IDs)
7. **Return** (With rate limit headers)

**Average Processing Time:** 1.5 - 3 seconds

---

## Best Practices

### Client-Side

1. **Debounce Input**
   ```typescript
   const debouncedGenerate = debounce(generatePlan, 500);
   ```

2. **Handle Loading States**
   ```typescript
   const [isLoading, setIsLoading] = useState(false);
   ```

3. **Error Handling**
   ```typescript
   try {
     const result = await fetch('/api/generate', {...});
   } catch (error) {
     toast.error('Network error');
   }
   ```

4. **Rate Limit Awareness**
   ```typescript
   const remaining = response.headers.get('X-RateLimit-Remaining');
   if (parseInt(remaining) < 2) {
     showWarning('Approaching rate limit');
   }
   ```

### Server-Side

1. **Caching** (Future)
   ```typescript
   const cacheKey = hash(input);
   if (cache.has(cacheKey)) {
     return cache.get(cacheKey);
   }
   ```

2. **Monitoring**
   ```typescript
   console.log('[API] Request from IP:', ip);
   ```

3. **Timeouts**
   ```typescript
   const controller = new AbortController();
   setTimeout(() => controller.abort(), 30000);
   ```

---

## Testing

### Unit Test Example

```typescript
import { validateInput, TravelInputSchema } from '@/lib/validation';

describe('Input Validation', () => {
  it('should accept valid input', () => {
    const result = validateInput(TravelInputSchema, {
      input: 'tokyo trip next week',
      focusMode: false,
    });
    expect(result.success).toBe(true);
  });

  it('should reject short input', () => {
    const result = validateInput(TravelInputSchema, {
      input: 'short',
    });
    expect(result.success).toBe(false);
  });
});
```

### Integration Test

```typescript
describe('POST /api/generate', () => {
  it('should generate travel plan', async () => {
    const response = await fetch('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: 'paris trip, book hotel, visit eiffel tower',
      }),
    });

    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.data.destinationContext.destination).toContain('Paris');
  });
});
```

---

## Changelog

### v1.0.0 (Current)
- Initial release
- POST /api/generate endpoint
- 9-stage prompt architecture
- Rate limiting by IP
- Input validation and sanitization

### Future (v1.1.0)
- GET /api/destinations (autocomplete)
- POST /api/plans/:id (save plans)
- GET /api/plans/:id (retrieve plans)
- WebSocket support for real-time updates

---

## Support

For API issues:
- Check [README.md](README.md) for setup
- Review [REQUIREMENTS.md](REQUIREMENTS.md) for dependencies
- Open GitHub issue with error details

---

**Last Updated:** January 9, 2026
