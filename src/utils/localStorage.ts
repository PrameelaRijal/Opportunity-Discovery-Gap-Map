import { AwarenessFeedback } from '../types';

const FEEDBACK_KEY = 'opportunityGapFeedback';

export const saveFeedback = (feedback: AwarenessFeedback): void => {
  const existing = getFeedback();
  existing.push(feedback);
  localStorage.setItem(FEEDBACK_KEY, JSON.stringify(existing));
};

export const getFeedback = (): AwarenessFeedback[] => {
  const stored = localStorage.getItem(FEEDBACK_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const getFeedbackForOpportunity = (opportunityId: string): AwarenessFeedback[] => {
  return getFeedback().filter(f => f.opportunityId === opportunityId);
};

export const calculateAwarenessPercentage = (opportunityId: string): number => {
  const feedback = getFeedbackForOpportunity(opportunityId);
  if (feedback.length === 0) return 0;
  
  const knewCount = feedback.filter(f => f.knewBefore).length;
  return Math.round((knewCount / feedback.length) * 100);
};

export const getRegionFeedbackStats = (region: string) => {
  const allFeedback = getFeedback();
  const regionFeedback = allFeedback.filter(f => f.region === region);
  
  if (regionFeedback.length === 0) {
    return { awarenessPercentage: 0, feedbackCount: 0 };
  }
  
  const knewCount = regionFeedback.filter(f => f.knewBefore).length;
  const awarenessPercentage = Math.round((knewCount / regionFeedback.length) * 100);
  
  return {
    awarenessPercentage,
    feedbackCount: regionFeedback.length
  };
};
