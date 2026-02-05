import { Search, TrendingDown, Map, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl mb-6">
            Mapping where opportunities exist but never reach the people who need them
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Identifying and visualizing the gap between educational and career opportunity availability 
            and awareness among rural and first-generation learners in India.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              to="/gap-map" 
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              View Opportunity Gap Map
            </Link>
            <Link 
              to="/opportunities" 
              className="bg-white text-indigo-600 border-2 border-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50 transition"
            >
              Explore Opportunities
            </Link>
            <Link 
              to="/why-this-matters" 
              className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition"
            >
              Why This Matters
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl text-center mb-12">Understanding the Opportunity Discovery Gap</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl mb-3">Opportunities Exist</h3>
              <p className="text-gray-600">
                Thousands of scholarships, courses, internships, and schemes are available for students
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingDown className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl mb-3">Awareness is Uneven</h3>
              <p className="text-gray-600">
                Information doesn't reach rural areas and first-generation learners equally
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Map className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl mb-3">This Platform Maps the Gap</h3>
              <p className="text-gray-600">
                We document and visualize where opportunities fail to reach those who need them
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl text-center mb-12">Platform Features</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Link to="/opportunities" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
              <h3 className="text-xl mb-2">📚 Opportunity Database</h3>
              <p className="text-gray-600">
                Searchable collection of scholarships, courses, internships, and government schemes
              </p>
            </Link>
            
            <Link to="/gap-map" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
              <h3 className="text-xl mb-2">🗺️ Interactive Gap Map</h3>
              <p className="text-gray-600">
                Geographic visualization showing awareness levels across different regions
              </p>
            </Link>
            
            <Link to="/dashboard" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
              <h3 className="text-xl mb-2">📊 Missed Opportunities Dashboard</h3>
              <p className="text-gray-600">
                Identify opportunities with high availability but low awareness
              </p>
            </Link>
            
            <Link to="/insights" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
              <h3 className="text-xl mb-2">📈 Data Insights</h3>
              <p className="text-gray-600">
                Charts and analysis of awareness gaps by region and opportunity type
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <AlertCircle className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-3xl mb-4">Help Us Map the Gap</h2>
          <p className="text-xl mb-6">
            Your anonymous feedback helps identify where awareness is lacking
          </p>
          <Link 
            to="/opportunities" 
            className="bg-white text-indigo-600 px-8 py-3 rounded-lg inline-block hover:bg-gray-100 transition"
          >
            Contribute Your Awareness
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 px-4 bg-gray-100">
        <div className="max-w-4xl mx-auto text-center text-sm text-gray-600">
          <p>
            <strong>Important:</strong> This platform identifies and documents opportunity discovery gaps. 
            It does not provide career advice or guarantee solutions. All data is collected anonymously 
            for research and awareness purposes only.
          </p>
        </div>
      </section>
    </div>
  );
}
