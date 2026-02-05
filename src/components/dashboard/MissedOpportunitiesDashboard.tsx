import { useState, useMemo } from 'react';
import { mockOpportunities } from '../../data/mockOpportunities';
import { calculateAwarenessPercentage } from '../../utils/localStorage';
import { OpportunityCard } from '../opportunities/OpportunityCard';
import { AlertTriangle, TrendingDown } from 'lucide-react';

export function MissedOpportunitiesDashboard() {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'awareness' | 'alphabetical'>('awareness');

  // Calculate awareness for all opportunities
  const opportunitiesWithAwareness = useMemo(() => {
    return mockOpportunities.map(opp => ({
      ...opp,
      awarenessPercentage: calculateAwarenessPercentage(opp.id)
    }));
  }, []);

  // Filter and sort
  const filteredOpportunities = useMemo(() => {
    let filtered = opportunitiesWithAwareness.filter(opp => {
      if (categoryFilter === 'all') return true;
      return opp.category === categoryFilter;
    });

    // Sort
    if (sortBy === 'awareness') {
      filtered.sort((a, b) => a.awarenessPercentage - b.awarenessPercentage);
    } else {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [opportunitiesWithAwareness, categoryFilter, sortBy]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = opportunitiesWithAwareness.length;
    const lowAwareness = opportunitiesWithAwareness.filter(o => o.awarenessPercentage < 40).length;
    const mediumAwareness = opportunitiesWithAwareness.filter(o => o.awarenessPercentage >= 40 && o.awarenessPercentage < 70).length;
    const highAwareness = opportunitiesWithAwareness.filter(o => o.awarenessPercentage >= 70).length;
    
    return { total, lowAwareness, mediumAwareness, highAwareness };
  }, [opportunitiesWithAwareness]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl mb-3">Missed Opportunities Dashboard</h1>
          <p className="text-gray-600">
            Opportunities with high availability but low awareness among intended beneficiaries
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-sm text-gray-600 mb-1">Total Opportunities</div>
            <div className="text-3xl">{stats.total}</div>
          </div>
          
          <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
            <div className="text-sm text-red-800 mb-1">Low Awareness (&lt;40%)</div>
            <div className="text-3xl text-red-600">{stats.lowAwareness}</div>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 p-6 rounded-lg">
            <div className="text-sm text-orange-800 mb-1">Medium Awareness (40-70%)</div>
            <div className="text-3xl text-orange-600">{stats.mediumAwareness}</div>
          </div>
          
          <div className="bg-green-50 border border-green-200 p-6 rounded-lg">
            <div className="text-sm text-green-800 mb-1">High Awareness (&gt;70%)</div>
            <div className="text-3xl text-green-600">{stats.highAwareness}</div>
          </div>
        </div>

        {/* Alert Banner */}
        {stats.lowAwareness > 0 && (
          <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-6 mb-8 flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl mb-2">Awareness Gap Alert</h2>
              <p className="text-gray-700">
                <strong>{stats.lowAwareness}</strong> opportunities have critically low awareness levels (&lt;40%). 
                These represent the most significant missed opportunities where beneficiaries remain unaware 
                of available resources.
              </p>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Categories</option>
                <option value="scholarship">Scholarship</option>
                <option value="course">Course</option>
                <option value="internship">Internship</option>
                <option value="government_scheme">Government Scheme</option>
                <option value="skill_development">Skill Development</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm mb-2 text-gray-700">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'awareness' | 'alphabetical')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="awareness">Awareness Level (Low to High)</option>
                <option value="alphabetical">Name (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Most Missed Opportunities Section */}
        {filteredOpportunities.filter(o => o.awarenessPercentage < 40).length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingDown className="w-6 h-6 text-red-600" />
              <h2 className="text-2xl">Most Missed Opportunities</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {filteredOpportunities
                .filter(o => o.awarenessPercentage < 40)
                .map(opportunity => (
                  <OpportunityCard 
                    key={opportunity.id}
                    opportunity={opportunity}
                    awarenessPercentage={opportunity.awarenessPercentage}
                  />
                ))}
            </div>
          </div>
        )}

        {/* All Opportunities */}
        <div>
          <h2 className="text-2xl mb-4">All Opportunities by Awareness Level</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {filteredOpportunities.map(opportunity => (
              <OpportunityCard 
                key={opportunity.id}
                opportunity={opportunity}
                awarenessPercentage={opportunity.awarenessPercentage}
              />
            ))}
          </div>
        </div>

        {filteredOpportunities.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No opportunities found matching your filters.
          </div>
        )}

        {/* Explanation */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg mb-2">Understanding the Dashboard</h3>
          <p className="text-gray-700 text-sm">
            This dashboard highlights the severity of opportunity discovery gaps. Opportunities with low 
            awareness percentages indicate that a large portion of intended beneficiaries are unaware of 
            these resources. The goal is to identify these gaps and work toward better information 
            dissemination strategies.
          </p>
        </div>
      </div>
    </div>
  );
}
