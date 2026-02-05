import { useState } from 'react';
import { mockRegionData } from '../../data/mockRegions';
import { MapPin, TrendingUp, TrendingDown, Award } from 'lucide-react';

export function RegionProfile() {
  const [selectedRegion, setSelectedRegion] = useState(mockRegionData[0]);

  const nationalAverage = Math.round(
    mockRegionData.reduce((sum, r) => sum + r.awarenessPercentage, 0) / mockRegionData.length
  );

  const comparisonToNational = selectedRegion.awarenessPercentage - nationalAverage;
  const isAboveAverage = comparisonToNational > 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl mb-3">Region Profiles</h1>
          <p className="text-gray-600">
            Detailed awareness data and opportunity statistics for specific regions
          </p>
        </div>

        {/* Region Selector */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <label className="block text-sm mb-2 text-gray-700">Select Region</label>
          <select
            value={selectedRegion.id}
            onChange={(e) => {
              const region = mockRegionData.find(r => r.id === e.target.value);
              if (region) setSelectedRegion(region);
            }}
            className="w-full md:w-96 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {mockRegionData.map(region => (
              <option key={region.id} value={region.id}>
                {region.name}, {region.state}
              </option>
            ))}
          </select>
        </div>

        {/* Region Header */}
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-8 h-8 text-indigo-600" />
            <div>
              <h2 className="text-3xl">{selectedRegion.name}</h2>
              <p className="text-gray-600">{selectedRegion.state}</p>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-sm text-gray-600 mb-2">Opportunities Available</div>
            <div className="text-4xl mb-2">{selectedRegion.opportunitiesCount}</div>
            <p className="text-sm text-gray-500">Active opportunities in this region</p>
          </div>

          <div className={`p-6 rounded-lg shadow-sm ${
            selectedRegion.awarenessPercentage < 40 ? 'bg-red-50 border border-red-200' :
            selectedRegion.awarenessPercentage < 70 ? 'bg-orange-50 border border-orange-200' :
            'bg-green-50 border border-green-200'
          }`}>
            <div className="text-sm text-gray-700 mb-2">Awareness Percentage</div>
            <div className="text-4xl mb-2">{selectedRegion.awarenessPercentage}%</div>
            <div className="bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  selectedRegion.awarenessPercentage < 40 ? 'bg-red-500' :
                  selectedRegion.awarenessPercentage < 70 ? 'bg-orange-500' :
                  'bg-green-500'
                }`}
                style={{ width: `${selectedRegion.awarenessPercentage}%` }}
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-sm text-gray-600 mb-2">Feedback Responses</div>
            <div className="text-4xl mb-2">{selectedRegion.feedbackCount}</div>
            <p className="text-sm text-gray-500">Anonymous responses collected</p>
          </div>
        </div>

        {/* Comparison to National Average */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h3 className="text-xl mb-4">Comparison to National Average</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">National Average</span>
                <span className="font-semibold">{nationalAverage}%</span>
              </div>
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${nationalAverage}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">{selectedRegion.name}</span>
                <span className="font-semibold">{selectedRegion.awarenessPercentage}%</span>
              </div>
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    selectedRegion.awarenessPercentage < 40 ? 'bg-red-500' :
                    selectedRegion.awarenessPercentage < 70 ? 'bg-orange-500' :
                    'bg-green-500'
                  }`}
                  style={{ width: `${selectedRegion.awarenessPercentage}%` }}
                />
              </div>
            </div>
          </div>

          <div className={`mt-4 p-4 rounded-lg flex items-center gap-3 ${
            isAboveAverage ? 'bg-green-50' : 'bg-red-50'
          }`}>
            {isAboveAverage ? (
              <TrendingUp className="w-6 h-6 text-green-600" />
            ) : (
              <TrendingDown className="w-6 h-6 text-red-600" />
            )}
            <div>
              <p className={isAboveAverage ? 'text-green-800' : 'text-red-800'}>
                {isAboveAverage ? (
                  <>This region is <strong>{comparisonToNational}%</strong> above the national average</>
                ) : (
                  <>This region is <strong>{Math.abs(comparisonToNational)}%</strong> below the national average</>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Most Missed Opportunity Types */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h3 className="text-xl mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" />
            Most Missed Opportunity Categories
          </h3>
          <p className="text-gray-600 mb-4 text-sm">
            These opportunity types have the lowest awareness in this region
          </p>
          <div className="flex flex-wrap gap-3">
            {selectedRegion.topMissedCategories.map((category, index) => (
              <div key={index} className="bg-red-50 border border-red-200 px-4 py-2 rounded-lg">
                <span className="text-red-800 capitalize">
                  {category.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg mb-2">Regional Insights</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {selectedRegion.awarenessPercentage < 40 && (
              <li>• This region shows critically low awareness and requires urgent intervention</li>
            )}
            {selectedRegion.awarenessPercentage >= 40 && selectedRegion.awarenessPercentage < 70 && (
              <li>• Awareness in this region is moderate but has room for improvement</li>
            )}
            {selectedRegion.awarenessPercentage >= 70 && (
              <li>• This region demonstrates strong awareness levels</li>
            )}
            <li>• {selectedRegion.opportunitiesCount} opportunities are available but awareness distribution may be uneven</li>
            <li>• Focus areas: {selectedRegion.topMissedCategories.join(', ').replace(/_/g, ' ')}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
