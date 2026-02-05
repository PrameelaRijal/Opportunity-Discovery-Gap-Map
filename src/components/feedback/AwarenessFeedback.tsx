import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { mockOpportunities } from '../../data/mockOpportunities';
import { indianStates } from '../../data/mockRegions';
import { saveFeedback } from '../../utils/localStorage';
import { CheckCircle, ArrowLeft } from 'lucide-react';

export function AwarenessFeedback() {
  const { opportunityId } = useParams<{ opportunityId: string }>();
  const navigate = useNavigate();
  const opportunity = mockOpportunities.find(o => o.id === opportunityId);

  const [knewBefore, setKnewBefore] = useState<boolean | null>(null);
  const [howHeard, setHowHeard] = useState('');
  const [region, setRegion] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!opportunity) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-gray-600">Opportunity not found</p>
          <Link to="/opportunities" className="text-indigo-600 hover:underline mt-4 inline-block">
            Back to Opportunities
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (knewBefore === null || !region) {
      alert('Please answer all required fields');
      return;
    }

    const feedback = {
      opportunityId: opportunity.id,
      knewBefore,
      howHeard: howHeard || undefined,
      region,
      timestamp: Date.now()
    };

    saveFeedback(feedback);
    setSubmitted(true);

    // Redirect after 2 seconds
    setTimeout(() => {
      navigate('/opportunities');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center bg-white p-8 rounded-lg shadow-sm">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl mb-3">Thank You!</h2>
          <p className="text-gray-600 mb-4">
            Your anonymous feedback has been recorded and will help identify awareness gaps.
          </p>
          <p className="text-sm text-gray-500">Redirecting you back to opportunities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link 
          to="/opportunities"
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Opportunities
        </Link>

        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl mb-4">Share Your Awareness</h1>
          
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
            <h2 className="text-xl mb-2">{opportunity.name}</h2>
            <p className="text-gray-700 text-sm">{opportunity.description}</p>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-800">
              <strong>Privacy Notice:</strong> This feedback is completely anonymous. We do not collect 
              any personal information. Your responses help us identify where awareness gaps exist.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Main Question */}
            <div>
              <label className="block mb-3">
                <span className="text-red-500">*</span> Did you know about this opportunity before today?
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                  <input
                    type="radio"
                    name="knewBefore"
                    value="yes"
                    checked={knewBefore === true}
                    onChange={() => setKnewBefore(true)}
                    className="w-5 h-5"
                  />
                  <span>Yes, I knew about it</span>
                </label>
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                  <input
                    type="radio"
                    name="knewBefore"
                    value="no"
                    checked={knewBefore === false}
                    onChange={() => setKnewBefore(false)}
                    className="w-5 h-5"
                  />
                  <span>No, this is new to me</span>
                </label>
              </div>
            </div>

            {/* Optional: How did you hear */}
            {knewBefore === true && (
              <div>
                <label className="block mb-2">
                  How did you hear about it? (Optional)
                </label>
                <select
                  value={howHeard}
                  onChange={(e) => setHowHeard(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select...</option>
                  <option value="school">School/College</option>
                  <option value="teacher">Teacher/Counselor</option>
                  <option value="friends">Friends/Family</option>
                  <option value="social_media">Social Media</option>
                  <option value="government_office">Government Office</option>
                  <option value="ngo">NGO/Community Organization</option>
                  <option value="online_search">Online Search</option>
                  <option value="other">Other</option>
                </select>
              </div>
            )}

            {/* Region Selection */}
            <div>
              <label className="block mb-2">
                <span className="text-red-500">*</span> Your State
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              >
                <option value="">Select your state...</option>
                {indianStates.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Submit Anonymous Feedback
            </button>
          </form>

          <div className="mt-6 text-sm text-gray-500 text-center">
            Your response helps identify regions where opportunities are not reaching intended beneficiaries
          </div>
        </div>
      </div>
    </div>
  );
}
