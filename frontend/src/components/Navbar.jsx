import { Link } from 'react-router-dom';
import { CalendarDays } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white/40 backdrop-blur-md border-b border-white/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-br from-brand-lightPurple to-brand-lightBlue rounded-lg">
              <CalendarDays className="text-white h-6 w-6" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-lightPurple to-blue-500">
              AI Event Planner
            </span>
          </Link>
          <div className="flex space-x-4">
            <Link to="/create" className="gradient-btn text-sm">
              Create Event
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
