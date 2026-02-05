import { AlertCircle, Users, TrendingDown, Target, Eye, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export function WhyThisMatters() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl mb-3">Why This Matters</h1>
          <p className="text-xl text-gray-600">
            Understanding the critical problem of opportunity discovery gaps in India
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <p className="text-lg mb-4">
            Across India, thousands of scholarships, courses, internships, and government schemes exist 
            to support students—especially those from rural areas and first-generation learner backgrounds. 
            Yet, a significant portion of intended beneficiaries remain completely unaware of these opportunities.
          </p>
          <p className="text-lg">
            This platform exists to identify, document, and visualize these <strong>opportunity discovery gaps</strong>—the 
            disconnect between what exists and who knows about it.
          </p>
        </div>

        {/* Key Problems */}
        <div className="mb-8">
          <h2 className="text-3xl mb-6">The Problems We're Addressing</h2>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6 flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2">Information Inequality</h3>
                <p className="text-gray-700">
                  Students in urban areas with better internet access, guidance counselors, and educated parents 
                  learn about opportunities quickly. Rural and first-generation learners often never hear about 
                  them, creating a systemic information gap that perpetuates educational inequality.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Eye className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2">Opportunity Blindness</h3>
                <p className="text-gray-700">
                  Many students and their families don't even know what opportunities exist or that they might 
                  be eligible. This "opportunity blindness" prevents them from taking action, even when resources 
                  are available and free.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2">First-Generation Learner Disadvantage</h3>
                <p className="text-gray-700">
                  Students whose parents haven't attended college lack the social capital and knowledge networks 
                  that help others navigate educational opportunities. They miss deadlines, don't know where to 
                  look, and often don't realize opportunities are meant for them.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2">Lack of Data on Awareness Gaps</h3>
                <p className="text-gray-700">
                  While we have data on opportunity availability, there's little systematic documentation of 
                  <em> who knows about them</em>. Without this data, policymakers and NGOs can't effectively 
                  target their outreach efforts.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What We Do */}
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-8 h-8 text-indigo-600" />
            <h2 className="text-3xl">What This Platform Does</h2>
          </div>
          <p className="text-gray-800 mb-4">
            This is <strong>not</strong> a career counseling service. We do not provide advice or guarantee solutions.
          </p>
          <p className="text-gray-800 mb-4">Instead, we:</p>
          <ul className="space-y-2 text-gray-800">
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Document opportunities</strong> - Collect and organize information about available scholarships, courses, and schemes</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Gather awareness data</strong> - Anonymously ask if people knew about these opportunities</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Visualize gaps</strong> - Create geographic maps showing where awareness is low despite high opportunity availability</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span><strong>Generate insights</strong> - Provide data-backed evidence of where intervention is needed</span>
            </li>
          </ul>
        </div>

        {/* Who Benefits */}
        <div className="mb-8">
          <h2 className="text-3xl mb-6">Who Benefits from This Platform?</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl mb-3">🎓 Students & Families</h3>
              <p className="text-gray-700">
                Discover opportunities they didn't know existed and contribute anonymous feedback to help 
                others in similar situations.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl mb-3">👨‍🏫 Teachers & Volunteers</h3>
              <p className="text-gray-700">
                Access a centralized database of opportunities to share with students and understand which 
                resources need better promotion.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl mb-3">🏛️ NGOs & Researchers</h3>
              <p className="text-gray-700">
                Use gap data to identify high-priority regions for awareness campaigns and measure the 
                effectiveness of outreach efforts.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl mb-3">📊 Policymakers</h3>
              <p className="text-gray-700">
                Make evidence-based decisions about where to invest in information dissemination and 
                guidance infrastructure.
              </p>
            </div>
          </div>
        </div>

        {/* Impact Example */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-8 h-8 text-green-600" />
            <h2 className="text-2xl">Real-World Impact</h2>
          </div>
          <p className="text-gray-800 mb-4">
            If our data shows that a district has 15 available scholarships but only 20% awareness, 
            an NGO can focus their workshop and awareness campaigns there. Teachers can prioritize 
            sharing specific opportunities that have low awareness in their region.
          </p>
          <p className="text-gray-800">
            The goal is not to solve every student's problem, but to <strong>make the invisible visible</strong>—to 
            show where opportunities exist but aren't reaching people.
          </p>
        </div>

        {/* Honest Limitations */}
        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-8 mb-8">
          <h2 className="text-2xl mb-4">Honest Limitations</h2>
          <p className="text-gray-800 mb-4">
            This platform cannot:
          </p>
          <ul className="space-y-2 text-gray-800">
            <li>• Guarantee anyone will get an opportunity</li>
            <li>• Provide personalized career counseling</li>
            <li>• Replace institutional guidance systems</li>
            <li>• Solve systemic inequality on its own</li>
          </ul>
          <p className="text-gray-800 mt-4">
            We are one tool in a larger ecosystem working toward educational equity. Our strength is 
            in <strong>evidence creation and awareness mapping</strong>, not in direct intervention.
          </p>
        </div>

        {/* Call to Action */}
        <div className="bg-indigo-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl mb-4">Be Part of the Solution</h2>
          <p className="text-xl mb-6">
            Your anonymous feedback helps identify where opportunities aren't reaching people who need them
          </p>
          <Link 
            to="/opportunities"
            className="bg-white text-indigo-600 px-8 py-3 rounded-lg inline-block hover:bg-gray-100 transition"
          >
            Explore Opportunities & Share Awareness
          </Link>
        </div>
      </div>
    </div>
  );
}
