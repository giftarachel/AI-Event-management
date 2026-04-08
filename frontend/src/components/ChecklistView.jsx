import { Users, CheckCircle, AlertTriangle } from 'lucide-react';

export default function ChecklistView({ resources, risks, volunteers }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Resources */}
      <div className="bg-white/50 p-6 border border-white/60 rounded-xl shadow-sm">
        <div className="flex items-center space-x-2 mb-4 pb-2 border-b border-brand-lightPurple/20">
          <CheckCircle className="text-brand-lightPurple h-5 w-5" />
          <h3 className="text-lg font-bold text-gray-800">Resource Checklist</h3>
        </div>
        {!resources || resources.length === 0 ? (
          <p className="text-gray-500 text-sm">No resources listed.</p>
        ) : (
          <ul className="space-y-3">
            {resources.map((item, index) => (
              <li key={index} className="flex items-start">
                <div className="h-5 w-5 rounded border border-gray-300 mr-3 mt-0.5 shrink-0 bg-white shadow-inner flex items-center justify-center text-transparent hover:text-brand-lightPurple cursor-pointer transition-colors duration-200">✓</div>
                <span className="text-gray-700 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-8">
        {/* Volunteers */}
        <div className="bg-blue-50/50 p-6 border border-blue-100 rounded-xl shadow-sm">
          <div className="flex items-center space-x-2 mb-2">
            <Users className="text-blue-500 h-5 w-5" />
            <h3 className="text-lg font-bold text-gray-800">Volunteer Estimation</h3>
          </div>
          <div className="flex items-end space-x-2 mt-4">
            <span className="text-5xl font-extrabold text-blue-600">
              {volunteers || 0}
            </span>
            <span className="text-gray-600 font-medium pb-1">volunteers recommended</span>
          </div>
        </div>

        {/* Risks */}
        <div className="bg-red-50/50 p-6 border border-red-100 rounded-xl shadow-sm">
          <div className="flex items-center space-x-2 mb-4 pb-2 border-b border-red-200">
            <AlertTriangle className="text-red-500 h-5 w-5" />
            <h3 className="text-lg font-bold text-gray-800">Risk & Contingency</h3>
          </div>
          {!risks || risks.length === 0 ? (
            <p className="text-gray-500 text-sm">No risks identified.</p>
          ) : (
            <ul className="space-y-3">
              {risks.map((item, index) => (
                <li key={index} className="flex items-start">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-2 mr-3 shrink-0"></div>
                  <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
