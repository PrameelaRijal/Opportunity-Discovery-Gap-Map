export interface Opportunity {
  id: string;
  name: string;
  category: 'scholarship' | 'course' | 'internship' | 'government_scheme' | 'skill_development';
  description: string;
  targetGroup: string;
  eligibleRegions: string[];
  deadline: string;
  cost: 'free' | 'paid';
  sourceLink: string;
  studentLevel?: string;
}

export interface AwarenessFeedback {
  opportunityId: string;
  knewBefore: boolean;
  howHeard?: string;
  region: string;
  timestamp: number;
}

export interface RegionData {
  id: string;
  name: string;
  state: string;
  opportunitiesCount: number;
  awarenessPercentage: number;
  feedbackCount: number;
  topMissedCategories: string[];
}

export interface GapData {
  region: string;
  awarenessLevel: 'high' | 'medium' | 'low';
  opportunitiesAvailable: number;
  awarenessPercentage: number;
}

export interface User {
  id: string;
  email: string;
  role: 'contributor' | 'researcher' | 'admin';
}
