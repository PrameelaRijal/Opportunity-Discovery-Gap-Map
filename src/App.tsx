import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/home/HomePage';
import { OpportunityDatabase } from './components/opportunities/OpportunityDatabase';
import { AwarenessFeedback } from './components/feedback/AwarenessFeedback';
import { GapMap } from './components/map/GapMap';
import { MissedOpportunitiesDashboard } from './components/dashboard/MissedOpportunitiesDashboard';
import { RegionProfile } from './components/region/RegionProfile';
import { DataInsights } from './components/insights/DataInsights';
import { WhyThisMatters } from './components/about/WhyThisMatters';
import { EthicsPrivacy } from './components/about/EthicsPrivacy';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/opportunities" element={<OpportunityDatabase />} />
            <Route path="/feedback/:opportunityId" element={<AwarenessFeedback />} />
            <Route path="/gap-map" element={<GapMap />} />
            <Route path="/dashboard" element={<MissedOpportunitiesDashboard />} />
            <Route path="/regions" element={<RegionProfile />} />
            <Route path="/insights" element={<DataInsights />} />
            <Route path="/why-this-matters" element={<WhyThisMatters />} />
            <Route path="/ethics" element={<EthicsPrivacy />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
