import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Clock, IndianRupee } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="inline-flex items-center space-x-2 bg-white/40 rounded-full px-4 py-1.5 mb-8 border border-white/50">
        <Sparkles className="h-4 w-4 text-brand-lightPurple" />
        <span className="text-sm font-medium">Powered by AI</span>
      </div>
      
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-gray-900">
        Plan Your Next Event <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-lightPurple to-blue-500">
          In Seconds
        </span>
      </h1>
      
      <p className="max-w-2xl text-lg text-gray-600 mb-10">
        Just type what you want, and our AI will instantly generate a full schedule, budget breakdown, resource checklist, and risk analysis. Say goodbye to stressful planning.
      </p>
      
      <Link to="/create" className="gradient-btn text-lg py-4 px-8 flex items-center space-x-3 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
        <span>Start Planning Now</span>
        <ArrowRight className="h-5 w-5" />
      </Link>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full text-left">
        <div className="glass-card">
          <div className="bg-brand-lightPurple/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <Clock className="text-brand-lightPurple h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Instant Schedules</h3>
          <p className="text-gray-600">Get hour-by-hour itineraries customized to your event's duration and scope.</p>
        </div>
        <div className="glass-card">
          <div className="bg-blue-500/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <IndianRupee className="text-blue-500 h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Smart Budgeting</h3>
          <p className="text-gray-600">Allocate your funds intelligently with AI-driven budget distribution tables.</p>
        </div>
        <div className="glass-card">
          <div className="bg-emerald-500/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <Sparkles className="text-emerald-500 h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Comprehensive Checks</h3>
          <p className="text-gray-600">Never miss a detail with generated resource lists and risk mitigation steps.</p>
        </div>
      </div>
    </div>
  );
}
