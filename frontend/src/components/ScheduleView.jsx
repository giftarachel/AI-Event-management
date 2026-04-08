export default function ScheduleView({ schedule }) {
  if (!schedule || schedule.length === 0) {
    return <div className="p-8 text-center text-gray-500">No schedule data available.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Event Schedule</h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-brand-lightPurple/10 border-b border-brand-lightPurple/20">
            <th className="p-4 rounded-tl-lg font-semibold text-gray-700 w-1/6">Time</th>
            <th className="p-4 font-semibold text-gray-700 w-1/2">Activity</th>
            <th className="p-4 font-semibold text-gray-700 w-1/6">Lead</th>
            <th className="p-4 rounded-tr-lg font-semibold text-gray-700 w-1/6">Priority</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((item, index) => (
            <tr 
              key={index} 
              className="border-b border-gray-100 last:border-b-0 hover:bg-white/40 transition-colors"
            >
              <td className="p-4 font-medium text-gray-800">{item.time}</td>
              <td className="p-4 text-gray-700">{item.activity}</td>
              <td className="p-4 text-gray-600">{item.lead}</td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  item.priority?.toLowerCase() === 'high' 
                    ? 'bg-red-100 text-red-700' 
                    : item.priority?.toLowerCase() === 'medium'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {item.priority || 'Normal'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
