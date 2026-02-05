import { useState } from 'react';
import { mockGapData } from '../../data/mockRegions';
import { MapPin, Filter } from 'lucide-react';

export function GapMap() {
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'awareness' | 'opportunities'>('awareness');

  const filteredData = mockGapData
    .filter(item => levelFilter === 'all' || item.awarenessLevel === levelFilter)
    .sort((a, b) => {
      if (sortBy === 'awareness') {
        return a.awarenessPercentage - b.awarenessPercentage;
      }
      return b.opportunitiesAvailable - a.opportunitiesAvailable;
    });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-red-500';
      case 'medium': return 'bg-orange-500';
      case 'high': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getLevelBorderColor = (level: string) => {
    switch (level) {
      case 'low': return 'border-red-500';
      case 'medium': return 'border-orange-500';
      case 'high': return 'border-green-500';
      default: return 'border-gray-500';
    }
  };

  const getLevelBgColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-red-50';
      case 'medium': return 'bg-orange-50';
      case 'high': return 'bg-green-50';
      default: return 'bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl mb-3">Opportunity Discovery Gap Map</h1>
          <p className="text-gray-600">
            Geographic visualization of awareness levels across different regions in India
          </p>
        </div>

        {/* Legend */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl mb-4">Awareness Levels</h2>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm">Low Awareness (&lt;40%) - Critical Gap Zone</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-500 rounded"></div>
              <span className="text-sm">Medium Awareness (40-60%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm">High Awareness (&gt;60%)</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                <Filter className="w-4 h-4 inline mr-1" />
                Filter by Awareness Level
              </label>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Levels</option>
                <option value="low">Low Awareness Only</option>
                <option value="medium">Medium Awareness Only</option>
                <option value="high">High Awareness Only</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm mb-2 text-gray-700">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'awareness' | 'opportunities')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="awareness">Awareness Level (Low to High)</option>
                <option value="opportunities">Opportunities Available (High to Low)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Map Visualization */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl mb-6">Regional Awareness Map</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredData.map((region, index) => (
              <div 
                key={index}
                className={`border-l-4 ${getLevelBorderColor(region.awarenessLevel)} ${getLevelBgColor(region.awarenessLevel)} p-4 rounded-lg`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
                    <h3 className="font-semibold">{region.region}</h3>
                  </div>
                  <span className={`${getLevelColor(region.awarenessLevel)} text-white text-xs px-2 py-1 rounded`}>
                    {region.awarenessLevel.toUpperCase()}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Opportunities Available:</span>
                    <span className="font-semibold">{region.opportunitiesAvailable}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Awareness Level:</span>
                    <span className="font-semibold">{region.awarenessPercentage}%</span>
                  </div>
                  <div className="mt-2">
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getLevelColor(region.awarenessLevel)}`}
                        style={{ width: `${region.awarenessPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredData.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No regions found matching your filter criteria.
            </div>
          )}
        </div>

        {/* Key Insights */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-xl mb-3">Critical Gap Zones</h2>
          <p className="text-gray-700 mb-4">
            Regions with high opportunity availability but low awareness represent the most significant 
            discovery gaps. These areas require urgent intervention for information dissemination.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {filteredData
              .filter(r => r.awarenessLevel === 'low')
              .slice(0, 3)
              .map((region, index) => (
                <div key={index} className="bg-white p-4 rounded border border-red-300">
                  <h3 className="font-semibold mb-1">{region.region}</h3>
                  <p className="text-sm text-gray-600">
                    {region.opportunitiesAvailable} opportunities, only {region.awarenessPercentage}% awareness
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
