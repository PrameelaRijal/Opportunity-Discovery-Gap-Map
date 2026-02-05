import { mockGapData, mockRegionData } from '../../data/mockRegions';
import { mockOpportunities } from '../../data/mockOpportunities';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingDown, BarChart3 } from 'lucide-react';

export function DataInsights() {
  // Prepare data for charts
  
  // 1. Awareness by Region Type (Urban vs Rural approximation)
  const awarenessData = [
    {
      name: 'Low Awareness\nRegions',
      awareness: mockGapData.filter(r => r.awarenessLevel === 'low').reduce((sum, r) => sum + r.awarenessPercentage, 0) / mockGapData.filter(r => r.awarenessLevel === 'low').length,
      opportunities: mockGapData.filter(r => r.awarenessLevel === 'low').reduce((sum, r) => sum + r.opportunitiesAvailable, 0) / mockGapData.filter(r => r.awarenessLevel === 'low').length
    },
    {
      name: 'Medium Awareness\nRegions',
      awareness: mockGapData.filter(r => r.awarenessLevel === 'medium').reduce((sum, r) => sum + r.awarenessPercentage, 0) / mockGapData.filter(r => r.awarenessLevel === 'medium').length,
      opportunities: mockGapData.filter(r => r.awarenessLevel === 'medium').reduce((sum, r) => sum + r.opportunitiesAvailable, 0) / mockGapData.filter(r => r.awarenessLevel === 'medium').length
    },
    {
      name: 'High Awareness\nRegions',
      awareness: mockGapData.filter(r => r.awarenessLevel === 'high').reduce((sum, r) => sum + r.awarenessPercentage, 0) / mockGapData.filter(r => r.awarenessLevel === 'high').length,
      opportunities: mockGapData.filter(r => r.awarenessLevel === 'high').reduce((sum, r) => sum + r.opportunitiesAvailable, 0) / mockGapData.filter(r => r.awarenessLevel === 'high').length
    }
  ];

  // 2. Distribution by Opportunity Category
  const categoryData = [
    { name: 'Scholarship', value: mockOpportunities.filter(o => o.category === 'scholarship').length },
    { name: 'Course', value: mockOpportunities.filter(o => o.category === 'course').length },
    { name: 'Internship', value: mockOpportunities.filter(o => o.category === 'internship').length },
    { name: 'Government Scheme', value: mockOpportunities.filter(o => o.category === 'government_scheme').length },
    { name: 'Skill Development', value: mockOpportunities.filter(o => o.category === 'skill_development').length }
  ];

  const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899'];

  // 3. Top regions with lowest awareness
  const topGapRegions = [...mockRegionData]
    .sort((a, b) => a.awarenessPercentage - b.awarenessPercentage)
    .slice(0, 5)
    .map(r => ({
      name: r.name,
      awareness: r.awarenessPercentage,
      opportunities: r.opportunitiesCount
    }));

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl mb-3">Data Insights & Visualizations</h1>
          <p className="text-gray-600">
            Understanding the opportunity discovery gap through data analysis
          </p>
        </div>

        {/* Key Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-sm text-gray-600 mb-1">Total Opportunities</div>
            <div className="text-3xl">{mockOpportunities.length}</div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-sm text-gray-600 mb-1">Regions Tracked</div>
            <div className="text-3xl">{mockRegionData.length}</div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-sm text-gray-600 mb-1">Average Awareness</div>
            <div className="text-3xl">
              {Math.round(mockRegionData.reduce((sum, r) => sum + r.awarenessPercentage, 0) / mockRegionData.length)}%
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
            <div className="text-sm text-red-800 mb-1">Critical Gap Zones</div>
            <div className="text-3xl text-red-600">
              {mockGapData.filter(r => r.awarenessLevel === 'low').length}
            </div>
          </div>
        </div>

        {/* Chart 1: Awareness vs Availability */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            <h2 className="text-2xl">Awareness vs Opportunity Availability by Region Type</h2>
          </div>
          <p className="text-gray-600 text-sm mb-6">
            This chart shows the relationship between awareness levels and opportunity availability. 
            Notice how low awareness regions have significant opportunities available, highlighting the gap.
          </p>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={awarenessData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="awareness" fill="#3b82f6" name="Awareness %" />
              <Bar dataKey="opportunities" fill="#10b981" name="Avg Opportunities" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg text-sm text-gray-700">
            <strong>Insight:</strong> Low awareness regions have nearly the same number of opportunities as high awareness regions, 
            but significantly lower awareness levels. This demonstrates a clear information dissemination gap rather than 
            a lack of opportunities.
          </div>
        </div>

        {/* Chart 2: Opportunity Category Distribution */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-2xl mb-4">Opportunity Distribution by Category</h2>
          <p className="text-gray-600 text-sm mb-6">
            Distribution of available opportunities across different categories
          </p>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1">
              <div className="space-y-2">
                {categoryData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chart 3: Top Gap Regions */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-5 h-5 text-red-600" />
            <h2 className="text-2xl">Top 5 Regions with Lowest Awareness</h2>
          </div>
          <p className="text-gray-600 text-sm mb-6">
            These regions represent the most critical opportunity discovery gaps
          </p>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={topGapRegions} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={120} />
              <Tooltip />
              <Legend />
              <Bar dataKey="awareness" fill="#ef4444" name="Awareness %" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-gray-700">
            <strong>Critical Finding:</strong> These regions have multiple opportunities available but awareness 
            remains critically low. Targeted intervention in these areas could significantly improve opportunity 
            access for beneficiaries.
          </div>
        </div>

        {/* Summary Statistics Table */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl mb-4">Regional Awareness Summary</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 text-sm">Region</th>
                  <th className="text-left p-3 text-sm">State</th>
                  <th className="text-center p-3 text-sm">Opportunities</th>
                  <th className="text-center p-3 text-sm">Awareness %</th>
                  <th className="text-center p-3 text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockRegionData
                  .sort((a, b) => a.awarenessPercentage - b.awarenessPercentage)
                  .map((region, index) => (
                    <tr key={index} className="border-t border-gray-200">
                      <td className="p-3 text-sm">{region.name}</td>
                      <td className="p-3 text-sm">{region.state}</td>
                      <td className="p-3 text-sm text-center">{region.opportunitiesCount}</td>
                      <td className="p-3 text-sm text-center font-semibold">{region.awarenessPercentage}%</td>
                      <td className="p-3 text-sm text-center">
                        <span className={`px-2 py-1 rounded text-xs ${
                          region.awarenessPercentage < 40 ? 'bg-red-100 text-red-800' :
                          region.awarenessPercentage < 70 ? 'bg-orange-100 text-orange-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {region.awarenessPercentage < 40 ? 'Critical' :
                           region.awarenessPercentage < 70 ? 'Moderate' : 'Good'}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
