import Link from 'next/link';

export default function MyRepresentativesPage() {
  const representatives = {
    city: [
      { name: "City Mayor", office: "Mayor", party: "Independent", term: "2023-2027" },
      { name: "City Council", office: "Council Member", party: "Democratic", term: "2022-2026" }
    ],
    county: [
      { name: "County Mayor", office: "County Executive", party: "Republican", term: "2022-2026" },
      { name: "County Council", office: "Commissioner", party: "Democratic", term: "2024-2028" }
    ],
    state: [
      { name: "State Rep", office: "State Representative", party: "Democratic", term: "2023-2025" },
      { name: "State Senator", office: "State Senator", party: "Republican", term: "2021-2027" }
    ],
    federal: [
      { name: "U.S.A President", office: "President", party: "Democratic", term: "2021-2025" },
      { name: "Federal Rep", office: "U.S. Representative", party: "Democratic", term: "2023-2025" },
      { name: "Federal Senator", office: "U.S. Senator", party: "Republican", term: "2019-2025" }
    ]
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'federal': return 'green';
      case 'state': return 'blue';
      case 'county': return 'orange';
      case 'city': return 'purple';
      default: return 'gray';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Link href="/account" className="text-purple-600 hover:text-purple-700 font-medium">
            ← Back to Account
          </Link>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          👥 My Elected Representatives
        </h1>
        <p className="text-lg text-gray-600">
          Your representatives at all levels of government
        </p>
      </div>

      {/* Representatives by Level */}
      <div className="space-y-8">
        {Object.entries(representatives).map(([level, reps]) => {
          const color = getLevelColor(level);
          return (
            <div key={level} className="bg-white rounded-lg shadow-md p-6">
              <h2 className={`text-2xl font-bold mb-4 capitalize ${
                color === 'green' ? 'text-green-600' :
                color === 'blue' ? 'text-blue-600' :
                color === 'orange' ? 'text-orange-600' :
                color === 'purple' ? 'text-purple-600' : 'text-gray-600'
              }`}>
                {level} Level
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reps.map((rep, index) => (
                  <Link 
                    key={index}
                    href={`/representatives/${level}/${rep.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block group"
                  >
                    <div className={`border-2 rounded-lg p-4 hover:shadow-lg transition-all ${
                      color === 'green' ? 'border-green-200 hover:border-green-300' :
                      color === 'blue' ? 'border-blue-200 hover:border-blue-300' :
                      color === 'orange' ? 'border-orange-200 hover:border-orange-300' :
                      color === 'purple' ? 'border-purple-200 hover:border-purple-300' : 'border-gray-200'
                    }`}>
                      <div className="flex items-center mb-3">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-3 ${
                          color === 'green' ? 'bg-green-100' :
                          color === 'blue' ? 'bg-blue-100' :
                          color === 'orange' ? 'bg-orange-100' :
                          color === 'purple' ? 'bg-purple-100' : 'bg-gray-100'
                        }`}>
                          <span className="text-lg">👤</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">
                            {rep.name}
                          </h3>
                          <p className="text-sm text-gray-600">{rep.office}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Party:</span>
                          <span className="font-medium">{rep.party}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Term:</span>
                          <span className="font-medium">{rep.term}</span>
                        </div>
                      </div>
                      <div className={`mt-3 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity ${
                        color === 'green' ? 'text-green-600' :
                        color === 'blue' ? 'text-blue-600' :
                        color === 'orange' ? 'text-orange-600' :
                        color === 'purple' ? 'text-purple-600' : 'text-gray-600'
                      }`}>
                        View Profile →
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Contact All Representatives
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            Schedule Meetings
          </button>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Track Voting Records
          </button>
        </div>
      </div>
    </div>
  );
}