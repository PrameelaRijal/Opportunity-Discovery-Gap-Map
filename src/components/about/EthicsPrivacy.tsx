import { Shield, Lock, Database, AlertCircle, CheckCircle } from 'lucide-react';

export function EthicsPrivacy() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl mb-3">Ethics, Privacy & Limitations</h1>
          <p className="text-xl text-gray-600">
            How we handle data, what we collect, and what you should know
          </p>
        </div>

        {/* Privacy Promise */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-green-600" />
            <h2 className="text-3xl">Our Privacy Promise</h2>
          </div>
          <p className="text-gray-800 text-lg">
            <strong>Your responses are completely anonymous.</strong> We do not collect names, phone numbers, 
            email addresses, or any personally identifiable information from feedback submissions.
          </p>
        </div>

        {/* What We Collect */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Database className="w-6 h-6 text-indigo-600" />
            <h2 className="text-2xl">What We Collect</h2>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Awareness Feedback (Anonymous)</h3>
                <p className="text-gray-700 text-sm">
                  • Whether you knew about a specific opportunity<br />
                  • How you heard about it (optional)<br />
                  • Your state/region (for geographic mapping)<br />
                  • Timestamp of response
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">User Accounts (Optional, Limited Use)</h3>
                <p className="text-gray-700 text-sm">
                  Only for contributors, researchers, and admins who need repeated access. We collect:<br />
                  • Email address<br />
                  • Password (encrypted)<br />
                  • Role designation
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What We DON'T Collect */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <h2 className="text-2xl">What We DON'T Collect</h2>
          </div>
          <ul className="space-y-2 text-gray-800">
            <li className="flex gap-2">
              <span>❌</span>
              <span><strong>Names</strong> - We never ask for your name in feedback submissions</span>
            </li>
            <li className="flex gap-2">
              <span>❌</span>
              <span><strong>Phone numbers</strong> - No contact information is collected</span>
            </li>
            <li className="flex gap-2">
              <span>❌</span>
              <span><strong>Personal background</strong> - No caste, income, or family details</span>
            </li>
            <li className="flex gap-2">
              <span>❌</span>
              <span><strong>Tracking cookies</strong> - No behavioral tracking or advertising cookies</span>
            </li>
            <li className="flex gap-2">
              <span>❌</span>
              <span><strong>IP addresses</strong> - We don't store your IP address with feedback</span>
            </li>
          </ul>
        </div>

        {/* How Data Is Used */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-2xl mb-6">How Your Data Is Used</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl mb-2">✅ Acceptable Uses</h3>
              <ul className="space-y-2 text-gray-700 text-sm ml-4">
                <li>• Creating awareness gap visualizations</li>
                <li>• Generating regional statistics</li>
                <li>• Research and academic evaluation</li>
                <li>• Identifying priority areas for outreach</li>
                <li>• Sharing aggregated insights with NGOs and policymakers</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl mb-2">❌ Never Used For</h3>
              <ul className="space-y-2 text-gray-700 text-sm ml-4">
                <li>• Identifying individual respondents</li>
                <li>• Selling data to third parties</li>
                <li>• Targeted advertising</li>
                <li>• Profiling users</li>
                <li>• Legal or government requests (we don't have identifying data to share)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Data Security */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-6 h-6 text-indigo-600" />
            <h2 className="text-2xl">Data Security</h2>
          </div>
          <p className="text-gray-700 mb-4">
            In this prototype version, data is stored locally in your browser. For production deployment:
          </p>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li>• All data would be encrypted in transit and at rest</li>
            <li>• Access would be restricted to authorized personnel only</li>
            <li>• Regular security audits would be conducted</li>
            <li>• Anonymous data cannot be reverse-engineered to identify users</li>
          </ul>
        </div>

        {/* Platform Limitations */}
        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-8 mb-8">
          <h2 className="text-2xl mb-4">Platform Limitations & Disclaimers</h2>
          
          <div className="space-y-4 text-gray-800">
            <div>
              <h3 className="font-semibold mb-2">🔍 Detection, Not Resolution</h3>
              <p className="text-sm">
                This platform identifies and documents awareness gaps. It does not guarantee that problems 
                will be solved or that users will receive opportunities.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">📊 Evidence for Action</h3>
              <p className="text-sm">
                Our role is to create evidence that can guide NGOs, teachers, and policymakers. We are 
                a tool, not a complete solution.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">⚖️ No Legal Liability</h3>
              <p className="text-sm">
                We do not verify all opportunities or guarantee their legitimacy. Users should verify 
                opportunity details independently.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">🚫 Not for PII Collection</h3>
              <p className="text-sm">
                This platform should not be used to collect personally identifiable information or 
                sensitive personal data.
              </p>
            </div>
          </div>
        </div>

        {/* Ethical Principles */}
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-8 mb-8">
          <h2 className="text-2xl mb-4">Our Ethical Principles</h2>
          
          <div className="space-y-3 text-gray-800">
            <div className="flex gap-3">
              <span className="text-indigo-600 font-bold">1.</span>
              <div>
                <strong>Transparency:</strong> We clearly state what we do and don't do
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-indigo-600 font-bold">2.</span>
              <div>
                <strong>Anonymity:</strong> Individual privacy is protected at all times
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-indigo-600 font-bold">3.</span>
              <div>
                <strong>Honesty:</strong> We don't make exaggerated claims or false promises
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-indigo-600 font-bold">4.</span>
              <div>
                <strong>Accessibility:</strong> Data and insights are shared openly for social benefit
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-indigo-600 font-bold">5.</span>
              <div>
                <strong>Non-exploitation:</strong> We never sell user data or exploit vulnerable populations
              </div>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl mb-4">Questions or Concerns?</h2>
          <p className="text-gray-700">
            This is a research-oriented social impact platform. If you have questions about how your 
            data is used, ethical concerns, or suggestions for improvement, we welcome your feedback.
          </p>
          <p className="text-gray-700 mt-4 text-sm">
            <strong>Remember:</strong> Viewing opportunities and contributing feedback does NOT require 
            creating an account. Login is only needed for repeated contributions, research access, or 
            administrative functions.
          </p>
        </div>
      </div>
    </div>
  );
}
