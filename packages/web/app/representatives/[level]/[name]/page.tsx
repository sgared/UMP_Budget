import Link from 'next/link';

interface RepresentativeProfileProps {
  params: {
    level: string;
    name: string;
  };
}

export default function RepresentativeProfile({ params }: RepresentativeProfileProps) {
  // Mock data based on the level and name
  const representative = {
    name: params.name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    office: params.level === 'federal' ? 'U.S. President' : 
           params.level === 'state' ? 'State Representative' :
           params.level === 'county' ? 'County Mayor' : 'City Mayor',
    level: params.level,
    party: 'Democratic',
    term: '2021-2025',
    phone: '(555) 123-4567',
    email: 'contact@office.gov',
    address: '123 Government St, Capitol City',
    bio: 'Dedicated public servant with over 10 years of experience in government. Focused on education, healthcare, and economic development.',
    committees: ['Education Committee', 'Budget Committee', 'Public Safety'],
    recentVotes: [
      { bill: 'Infrastructure Bill', vote: 'Yes', date: '2024-11-15' },
      { bill: 'Education Funding Act', vote: 'Yes', date: '2024-11-10' },
      { bill: 'Tax Reform Bill', vote: 'No', date: '2024-11-05' }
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

  const color = getLevelColor(params.level);

  const responsibilities = {
    federal: [
      'National defense and security',
      'Interstate commerce regulation',
      'Federal taxation and spending',
      'International relations'
    ],
    state: [
      'State laws and regulations',
      'Education policy',
      'Healthcare programs',
      'Transportation infrastructure'
    ],
    county: [
      'County services administration',
      'Property tax collection',
      'Sheriff and court systems',
      'Public health services'
    ],
    city: [
      'Local ordinances',
      'Police and fire services',
      'Municipal utilities',
      'Parks and recreation'
    ]
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Link href="/account/representatives" className="text-purple-600 hover:text-purple-700 font-medium">
            ← Back to Representatives
          </Link>
        </div>
        <div className="flex items-center">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mr-6 ${
            color === 'green' ? 'bg-green-100' :
            color === 'blue' ? 'bg-blue-100' :
            color === 'orange' ? 'bg-orange-100' :
            color === 'purple' ? 'bg-purple-100' : 'bg-gray-100'
          }`}>
            <span className="text-3xl">👤</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{representative.name}</h1>
            <p className={`text-lg font-medium ${
              color === 'green' ? 'text-green-600' :
              color === 'blue' ? 'text-blue-600' :
              color === 'orange' ? 'text-orange-600' :
              color === 'purple' ? 'text-purple-600' : 'text-gray-600'
            }`}>
              {representative.office}
            </p>
            <p className="text-gray-600">{representative.party} • {representative.term}</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Bio */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed">{representative.bio}</p>
          </div>

          {/* What They Do */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What They Do</h2>
            <ul className="space-y-2">
              {responsibilities[params.level as keyof typeof responsibilities]?.map((resp, index) => (
                <li key={index} className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-3 ${
                    color === 'green' ? 'bg-green-500' :
                    color === 'blue' ? 'bg-blue-500' :
                    color === 'orange' ? 'bg-orange-500' :
                    color === 'purple' ? 'bg-purple-500' : 'bg-gray-500'
                  }`}></div>
                  <span className="text-gray-700">{resp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Why It Matters */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why It Matters</h2>
            <p className="text-gray-700">
              Your {params.level} representative plays a crucial role in decisions that directly affect your daily life. 
              From policy decisions to budget allocations, their work impacts your community's future. 
              Stay engaged and make your voice heard on issues that matter to you.
            </p>
          </div>

          {/* Recent Votes */}
          {params.level !== 'city' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Votes</h2>
              <div className="space-y-3">
                {representative.recentVotes.map((vote, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{vote.bill}</p>
                      <p className="text-sm text-gray-600">{vote.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      vote.vote === 'Yes' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {vote.vote}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-600">Phone</label>
                <p className="text-gray-900">{representative.phone}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Email</label>
                <p className="text-gray-900">{representative.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Address</label>
                <p className="text-gray-900">{representative.address}</p>
              </div>
            </div>
            <button className={`w-full mt-4 px-4 py-2 rounded-lg text-white transition-colors ${
              color === 'green' ? 'bg-green-600 hover:bg-green-700' :
              color === 'blue' ? 'bg-blue-600 hover:bg-blue-700' :
              color === 'orange' ? 'bg-orange-600 hover:bg-orange-700' :
              color === 'purple' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-gray-600'
            }`}>
              Contact Representative
            </button>
          </div>

          {/* Committees */}
          {representative.committees.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Committees</h3>
              <ul className="space-y-2">
                {representative.committees.map((committee, index) => (
                  <li key={index} className={`text-sm px-3 py-2 rounded-lg ${
                    color === 'green' ? 'bg-green-50 text-green-700' :
                    color === 'blue' ? 'bg-blue-50 text-blue-700' :
                    color === 'orange' ? 'bg-orange-50 text-orange-700' :
                    color === 'purple' ? 'bg-purple-50 text-purple-700' : 'bg-gray-50 text-gray-700'
                  }`}>
                    {committee}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left p-2 rounded-lg hover:bg-gray-100 transition-colors">
                📧 Send Message
              </button>
              <button className="w-full text-left p-2 rounded-lg hover:bg-gray-100 transition-colors">
                📅 Request Meeting
              </button>
              <button className="w-full text-left p-2 rounded-lg hover:bg-gray-100 transition-colors">
                🗳️ View Voting Record
              </button>
              <button className="w-full text-left p-2 rounded-lg hover:bg-gray-100 transition-colors">
                📰 Get Updates
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}