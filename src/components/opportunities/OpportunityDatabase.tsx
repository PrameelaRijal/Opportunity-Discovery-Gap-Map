import { useState, useMemo } from 'react';
import { mockOpportunities } from '../../data/mockOpportunities';
import { OpportunityCard } from './OpportunityCard';
import { Search, Filter } from 'lucide-react';
import { calculateAwarenessPercentage } from '../../utils/localStorage';

export function OpportunityDatabase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [costFilter, setCostFilter] = useState<string>('all');

  const filteredOpportunities = useMemo(() => {
    return mockOpportunities.filter(opp => {
      const matchesSearch = opp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           opp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           opp.targetGroup.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = categoryFilter === 'all' || opp.category === categoryFilter;
      const matchesCost = costFilter === 'all' || opp.cost === costFilter;
      
      return matchesSearch && matchesCategory && matchesCost;
    });
  }, [searchTerm, categoryFilter, costFilter]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl mb-3">Opportunity Database</h1>
          <p className="text-gray-600">
            Explore scholarships, courses, internships, and schemes available for students across India
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="md:col-span-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search opportunities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                <Filter className="w-4 h-4 inline mr-1" />
                Category
              </label>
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

            {/* Cost Filter */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">Cost</label>
              <select
                value={costFilter}
                onChange={(e) => setCostFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All</option>
                <option value="free">Free Only</option>
                <option value="paid">Paid</option>
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-end">
              <div className="text-sm text-gray-600">
                Showing <strong>{filteredOpportunities.length}</strong> of <strong>{mockOpportunities.length}</strong> opportunities
              </div>
            </div>
          </div>
        </div>

        {/* Opportunities Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredOpportunities.map(opportunity => (
            <OpportunityCard 
              key={opportunity.id} 
              opportunity={opportunity}
              awarenessPercentage={calculateAwarenessPercentage(opportunity.id)}
            />
          ))}
        </div>

        {filteredOpportunities.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No opportunities found matching your filters. Try adjusting your search criteria.
          </div>
        )}
      </div>
    </div>
  );
}
