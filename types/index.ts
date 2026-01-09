// Core Types for TripStruct AI

export type TravelPhase = 'PRE_DEPARTURE' | 'TRANSIT' | 'IN_STAY' | 'FLEXIBLE';

export type Priority = 'High' | 'Medium' | 'Low';

export type TripType = 'Domestic' | 'International' | 'Unknown';

export interface Task {
  id: string;
  original: string;
  cleaned: string;
  phase: string;
  priority: Priority;
  timeHint?: string;
  inferred: boolean;
  completed?: boolean;
}

export interface DestinationContext {
  destination: string;
  tripType: TripType;
  confidence: 'High' | 'Medium' | 'Low';
}

export interface TravelPlan {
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

export interface APIRequest {
  input: string;
  focusMode?: boolean;
}

export interface APIResponse {
  success: boolean;
  data?: TravelPlan;
  error?: string;
}
