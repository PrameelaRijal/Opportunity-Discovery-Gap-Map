import { Link } from 'react-router-dom';
import { MapPin, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4 mt-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-indigo-400" />
              <span className="font-semibold text-white">Opportunity Gap Map</span>
            </div>
            <p className="text-sm text-gray-400">
              Mapping where opportunities exist but never reach the people who need them.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Explore</h3>
            <div className="space-y-2 text-sm">
              <Link to="/opportunities" className="block hover:text-white transition">
                Opportunities
              </Link>
              <Link to="/gap-map" className="block hover:text-white transition">
                Gap Map
              </Link>
              <Link to="/dashboard" className="block hover:text-white transition">
                Dashboard
              </Link>
              <Link to="/insights" className="block hover:text-white transition">
                Data Insights
              </Link>
            </div>
          </div>

          {/* Learn More */}
          <div>
            <h3 className="font-semibold text-white mb-4">Learn More</h3>
            <div className="space-y-2 text-sm">
              <Link to="/why-this-matters" className="block hover:text-white transition">
                Why This Matters
              </Link>
              <Link to="/regions" className="block hover:text-white transition">
                Region Profiles
              </Link>
              <Link to="/ethics" className="block hover:text-white transition">
                Ethics & Privacy
              </Link>
            </div>
          </div>

          {/* Important Notice */}
          <div>
            <h3 className="font-semibold text-white mb-4">Important</h3>
            <p className="text-sm text-gray-400">
              This platform identifies awareness gaps but does not provide career advice or guarantee solutions.
            </p>
            <p className="text-sm text-gray-400 mt-2">
              All feedback is collected anonymously.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p className="flex items-center justify-center gap-2 mb-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> for educational equity in India
          </p>
          <p className="text-gray-500">
            © 2026 Opportunity Discovery Gap Map. Research & Social Impact Platform.
          </p>
        </div>
      </div>
    </footer>
  );
}
