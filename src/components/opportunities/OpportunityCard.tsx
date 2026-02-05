import { Opportunity } from '../../types';
import { ExternalLink, Calendar, MapPin, Tag, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

interface OpportunityCardProps {
  opportunity: Opportunity;
  awarenessPercentage?: number;
  showFeedbackLink?: boolean;
}

export function OpportunityCard({ opportunity, awarenessPercentage, showFeedbackLink = true }: OpportunityCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'scholarship': return 'bg-blue-100 text-blue-800';
      case 'course': return 'bg-green-100 text-green-800';
      case 'internship': return 'bg-purple-100 text-purple-800';
      case 'government_scheme': return 'bg-orange-100 text-orange-800';
      case 'skill_development': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCategory = (category: string) => {
    return category.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl pr-4">{opportunity.name}</h3>
        <span className={`${getCategoryColor(opportunity.category)} px-3 py-1 rounded-full text-sm whitespace-nowrap`}>
          {formatCategory(opportunity.category)}
        </span>
      </div>
      
      <p className="text-gray-600 mb-4">{opportunity.description}</p>
      
      <div className="space-y-2 mb-4 text-sm">
        <div className="flex items-start gap-2">
          <Users className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <span className="text-gray-700"><strong>Target:</strong> {opportunity.targetGroup}</span>
        </div>
        
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <span className="text-gray-700"><strong>Regions:</strong> {opportunity.eligibleRegions.join(', ')}</span>
        </div>
        
        <div className="flex items-start gap-2">
          <Calendar className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <span className="text-gray-700"><strong>Deadline:</strong> {opportunity.deadline}</span>
        </div>
        
        <div className="flex items-start gap-2">
          <Tag className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <span className={`${opportunity.cost === 'free' ? 'text-green-600' : 'text-orange-600'}`}>
            <strong>{opportunity.cost === 'free' ? 'FREE' : 'PAID'}</strong>
          </span>
        </div>
      </div>
      
      {awarenessPercentage !== undefined && (
        <div className="mb-4 p-3 bg-gray-50 rounded">
          <div className="text-sm text-gray-600 mb-1">Current Awareness Level</div>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  awarenessPercentage >= 70 ? 'bg-green-500' : 
                  awarenessPercentage >= 40 ? 'bg-orange-500' : 
                  'bg-red-500'
                }`}
                style={{ width: `${awarenessPercentage}%` }}
              />
            </div>
            <span className="text-sm font-semibold">{awarenessPercentage}%</span>
          </div>
        </div>
      )}
      
      <div className="flex gap-3 flex-wrap">
        <a 
          href={opportunity.sourceLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 text-sm"
        >
          <ExternalLink className="w-4 h-4" />
          View Details
        </a>
        
        {showFeedbackLink && (
          <Link 
            to={`/feedback/${opportunity.id}`}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 text-sm"
          >
            Share Your Awareness
          </Link>
        )}
      </div>
    </div>
  );
}
