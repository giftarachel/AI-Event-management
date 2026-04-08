import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function BudgetView({ budget }) {
  if (!budget || budget.length === 0) {
    return <div className="p-8 text-center text-gray-500">No budget data available.</div>;
  }

  const totalAmount = budget.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  // Generate chart data
  const data = {
    labels: budget.map(item => item.category),
    datasets: [
      {
        data: budget.map(item => item.amount),
        backgroundColor: [
          'rgba(216, 180, 226, 0.8)', // brand.lightPurple
          'rgba(144, 202, 249, 0.8)', // brand.lightBlue
          'rgba(255, 159, 64, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)',
          'rgba(255, 205, 86, 0.8)',
          'rgba(201, 203, 207, 0.8)'
        ],
        borderColor: [
          'rgb(216, 180, 226)',
          'rgb(144, 202, 249)',
          'rgb(255, 159, 64)',
          'rgb(75, 192, 192)',
          'rgb(153, 102, 255)',
          'rgb(255, 205, 86)',
          'rgb(201, 203, 207)'
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-6 text-gray-800">Budget Allocation</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Table View */}
        <div className="bg-white/40 p-4 rounded-xl border border-white/50">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white border-b-2">
                <th className="p-2 font-semibold text-gray-700">Category</th>
                <th className="p-2 font-semibold text-gray-700 text-right">Amount (INR)</th>
              </tr>
            </thead>
            <tbody>
              {budget.map((item, index) => (
                <tr key={index} className="border-b border-white/50">
                  <td className="p-3 text-gray-700">{item.category}</td>
                  <td className="p-3 font-medium text-gray-800 text-right">
                    ₹{Number(item.amount).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
              <tr className="bg-white/30 font-bold">
                <td className="p-3 text-gray-900">Total</td>
                <td className="p-3 text-gray-900 text-right">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Chart View */}
        <div className="bg-white/40 p-6 rounded-xl border border-white/50 flex flex-col items-center justify-center">
          <div className="w-full max-w-[300px]">
            <Pie data={data} options={{ plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </div>
      </div>
    </div>
  );
}
