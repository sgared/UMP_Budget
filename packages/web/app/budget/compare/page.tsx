export default function CompareBudgetsPage() {
  const comparisonData = [
    {
      category: 'Education',
      federal: { amount: 80, percentage: 1.3 },
      state: { amount: 650, percentage: 25 },
      local: { amount: 400, percentage: 35 }
    },
    {
      category: 'Healthcare',
      federal: { amount: 1600, percentage: 25 },
      state: { amount: 520, percentage: 20 },
      local: { amount: 50, percentage: 4 }
    },
    {
      category: 'Transportation',
      federal: { amount: 100, percentage: 1.6 },
      state: { amount: 180, percentage: 7 },
      local: { amount: 120, percentage: 10 }
    },
    {
      category: 'Public Safety',
      federal: { amount: 50, percentage: 0.8 },
      state: { amount: 130, percentage: 5 },
      local: { amount: 200, percentage: 18 }
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Compare Government Spending
        </h1>
        <p className="text-lg text-gray-600">
          See how different levels of government allocate resources across key areas
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            Spending by Category (Billions)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Federal
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  State (Avg)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Local (Avg)
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {comparisonData.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {row.category}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      ${row.federal.amount}B ({row.federal.percentage}%)
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      ${row.state.amount}B ({row.state.percentage}%)
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      ${row.local.amount}B ({row.local.percentage}%)
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">
            Federal Focus
          </h3>
          <ul className="text-sm text-blue-700 space-y-2">
            <li>• National defense and security</li>
            <li>• Social insurance programs</li>
            <li>• Interstate commerce</li>
            <li>• Foreign relations</li>
          </ul>
        </div>
        <div className="bg-green-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-900 mb-4">
            State Focus
          </h3>
          <ul className="text-sm text-green-700 space-y-2">
            <li>• Education systems</li>
            <li>• Healthcare programs</li>
            <li>• Transportation infrastructure</li>
            <li>• Environmental protection</li>
          </ul>
        </div>
        <div className="bg-purple-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-purple-900 mb-4">
            Local Focus
          </h3>
          <ul className="text-sm text-purple-700 space-y-2">
            <li>• Public safety (police, fire)</li>
            <li>• Local schools</li>
            <li>• Municipal utilities</li>
            <li>• Parks and recreation</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 bg-gray-50 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Understanding the Division
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Why Different Levels?</h4>
            <p className="text-sm text-gray-600">
              The federal system divides responsibilities based on scope and efficiency. 
              National issues are handled federally, while local services are managed locally 
              for better responsiveness to community needs.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Funding Sources</h4>
            <p className="text-sm text-gray-600">
              Each level has different revenue sources: federal relies heavily on income taxes, 
              states use income and sales taxes, and local governments depend on property taxes 
              and service fees.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}