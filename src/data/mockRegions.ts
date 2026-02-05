import { RegionData, GapData } from '../types';

export const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

export const mockRegionData: RegionData[] = [
  {
    id: 'reg-1',
    name: 'Sitamarhi',
    state: 'Bihar',
    opportunitiesCount: 15,
    awarenessPercentage: 23,
    feedbackCount: 45,
    topMissedCategories: ['scholarship', 'skill_development']
  },
  {
    id: 'reg-2',
    name: 'Dhanbad',
    state: 'Jharkhand',
    opportunitiesCount: 18,
    awarenessPercentage: 31,
    feedbackCount: 52,
    topMissedCategories: ['internship', 'course']
  },
  {
    id: 'reg-3',
    name: 'Baran',
    state: 'Rajasthan',
    opportunitiesCount: 14,
    awarenessPercentage: 28,
    feedbackCount: 38,
    topMissedCategories: ['government_scheme', 'scholarship']
  },
  {
    id: 'reg-4',
    name: 'Raichur',
    state: 'Karnataka',
    opportunitiesCount: 16,
    awarenessPercentage: 45,
    feedbackCount: 61,
    topMissedCategories: ['skill_development', 'internship']
  },
  {
    id: 'reg-5',
    name: 'Balrampur',
    state: 'Uttar Pradesh',
    opportunitiesCount: 17,
    awarenessPercentage: 19,
    feedbackCount: 43,
    topMissedCategories: ['scholarship', 'course']
  },
  {
    id: 'reg-6',
    name: 'Kalahandi',
    state: 'Odisha',
    opportunitiesCount: 13,
    awarenessPercentage: 26,
    feedbackCount: 35,
    topMissedCategories: ['scholarship', 'government_scheme']
  },
  {
    id: 'reg-7',
    name: 'Bangalore Urban',
    state: 'Karnataka',
    opportunitiesCount: 20,
    awarenessPercentage: 78,
    feedbackCount: 120,
    topMissedCategories: ['government_scheme']
  },
  {
    id: 'reg-8',
    name: 'Pune',
    state: 'Maharashtra',
    opportunitiesCount: 20,
    awarenessPercentage: 72,
    feedbackCount: 115,
    topMissedCategories: ['skill_development']
  },
  {
    id: 'reg-9',
    name: 'Gurugram',
    state: 'Haryana',
    opportunitiesCount: 19,
    awarenessPercentage: 81,
    feedbackCount: 98,
    topMissedCategories: ['scholarship']
  },
  {
    id: 'reg-10',
    name: 'Champawat',
    state: 'Uttarakhand',
    opportunitiesCount: 14,
    awarenessPercentage: 34,
    feedbackCount: 29,
    topMissedCategories: ['internship', 'course']
  }
];

export const mockGapData: GapData[] = [
  // Low awareness regions (rural/remote)
  { region: 'Sitamarhi, Bihar', awarenessLevel: 'low', opportunitiesAvailable: 15, awarenessPercentage: 23 },
  { region: 'Balrampur, UP', awarenessLevel: 'low', opportunitiesAvailable: 17, awarenessPercentage: 19 },
  { region: 'Kalahandi, Odisha', awarenessLevel: 'low', opportunitiesAvailable: 13, awarenessPercentage: 26 },
  { region: 'Baran, Rajasthan', awarenessLevel: 'low', opportunitiesAvailable: 14, awarenessPercentage: 28 },
  { region: 'Champawat, Uttarakhand', awarenessLevel: 'low', opportunitiesAvailable: 14, awarenessPercentage: 34 },
  
  // Medium awareness regions
  { region: 'Dhanbad, Jharkhand', awarenessLevel: 'medium', opportunitiesAvailable: 18, awarenessPercentage: 31 },
  { region: 'Raichur, Karnataka', awarenessLevel: 'medium', opportunitiesAvailable: 16, awarenessPercentage: 45 },
  { region: 'Kolar, Karnataka', awarenessLevel: 'medium', opportunitiesAvailable: 15, awarenessPercentage: 52 },
  { region: 'Salem, Tamil Nadu', awarenessLevel: 'medium', opportunitiesAvailable: 17, awarenessPercentage: 58 },
  
  // High awareness regions (urban)
  { region: 'Bangalore Urban, Karnataka', awarenessLevel: 'high', opportunitiesAvailable: 20, awarenessPercentage: 78 },
  { region: 'Pune, Maharashtra', awarenessLevel: 'high', opportunitiesAvailable: 20, awarenessPercentage: 72 },
  { region: 'Gurugram, Haryana', awarenessLevel: 'high', opportunitiesAvailable: 19, awarenessPercentage: 81 },
  { region: 'Chennai, Tamil Nadu', awarenessLevel: 'high', opportunitiesAvailable: 20, awarenessPercentage: 75 },
  { region: 'Hyderabad, Telangana', awarenessLevel: 'high', opportunitiesAvailable: 20, awarenessPercentage: 77 }
];
