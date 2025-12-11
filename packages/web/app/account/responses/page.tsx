import Link from 'next/link';

export default function MyResponsesPage() {
  const responses = [
    {
      id: 1,
      title: "Federal Government Response",
      type: "Survey",
      date: "2024-12-10",
      status: "Submitted",
      level: "Federal",
      summary: "Completed federal policy survey on healthcare and education"
    },
    {
      id: 2,
      title: "Local Town Hall Feedback",
      type: "Comment",
      date: "2024-12-08",
      status: "Reviewed",
      level: "Local",
      summary: "Provided input on proposed park renovation project"
    },
    {
      id: 3,
      title: "State Budget Priorities",
      type: "Survey",
      date: "2024-12-05",
      status: "In Review",
      level: "State",
      summary: "Ranked priorities for state education funding"
    },
    {
      id: 4,
      title: "Federal Transparency Initiative",
      type: "Petition",
      date: "2024-12-01",
      status: "Approved",
      level: "Federal",
      summary: "Signed petition for improved government transparency"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Submitted': return 'bg-blue-100 text-blue-800';
      case 'Reviewed': return 'bg-green-100 text-green-800';
      case 'In Review': return 'bg-yellow-100 text-yellow-800';
      case 'Approved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Federal': return 'text-green-600';
      case 'State': return 'text-blue-600';
      case 'Local': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  const stats = {
    totalResponses: responses.length,
    thisMonth: 3,
    pending: responses.filter(r => r.status === 'In Review').length,
    approved: responses.filter(r => r.status === 'Approved' || r.status === 'Reviewed').length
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
          📝 My Responses
        </h1>
        <p className="text-lg text-gray-600">
          Track your civic engagement activities and responses
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Responses</h3>
          <p className="text-3xl font-bold text-purple-600">{stats.totalResponses}</p>
          <p className="text-sm text-gray-600">All time</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">This Month</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.thisMonth}</p>
          <p className="text-sm text-gray-600">Recent activity</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Pending Review</h3>
          <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
          <p className="text-sm text-gray-600">Awaiting response</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Approved</h3>
          <p className="text-3xl font-bold text-green-600">{stats.approved}</p>
          <p className="text-sm text-gray-600">Successfully processed</p>
        </div>
      </div>

      {/* Response History */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Response History</h2>
          <div className="flex space-x-2">
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
              <option>All Levels</option>
              <option>Federal</option>
              <option>State</option>
              <option>Local</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
              <option>All Types</option>
              <option>Survey</option>
              <option>Comment</option>
              <option>Petition</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {responses.map((response) => (
            <div key={response.id} className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <h3 className="font-semibold text-gray-900 mr-3">{response.title}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(response.status)}`}>
                      {response.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{response.summary}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className={`font-medium ${getLevelColor(response.level)}`}>
                      {response.level}
                    </span>
                    <span className="text-gray-600">Type: {response.type}</span>
                    <span className="text-gray-600">Date: {response.date}</span>
                  </div>
                </div>
                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium ml-4">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button className="text-purple-600 hover:text-purple-700 font-medium">
            Load More Responses
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Submit New Response
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Export Response History
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            View Feedback Received
          </button>
        </div>
      </div>
    </div>
  );
}