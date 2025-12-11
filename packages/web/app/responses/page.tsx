import Link from 'next/link';

export default function ResponsesPage() {
  const responses = [
    {
      id: 1,
      title: "Immigration Policy Executive Order",
      userResponse: "I believe this policy needs more consideration for family unity and due process rights...",
      submissionDate: "December 10, 2024",
      status: "Under Review",
      category: "Federal",
      engagement: {
        likes: 24,
        replies: 8,
        shares: 5
      }
    },
    {
      id: 2,
      title: "Local Park Renovation Project",
      userResponse: "The community would benefit more from updated playground equipment rather than...",
      submissionDate: "December 8, 2024",
      status: "Acknowledged",
      category: "Local",
      engagement: {
        likes: 12,
        replies: 3,
        shares: 2
      }
    },
    {
      id: 3,
      title: "State Education Funding",
      userResponse: "Teachers deserve better compensation and schools need more resources for...",
      submissionDate: "December 5, 2024",
      status: "Responded",
      category: "State",
      engagement: {
        likes: 18,
        replies: 6,
        shares: 4
      }
    },
    {
      id: 4,
      title: "Federal Infrastructure Bill",
      userResponse: "Rural areas should receive equal consideration in broadband expansion plans...",
      submissionDate: "December 1, 2024",
      status: "Implemented",
      category: "Federal",
      engagement: {
        likes: 31,
        replies: 12,
        shares: 8
      }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Under Review': return 'bg-yellow-100 text-yellow-800';
      case 'Acknowledged': return 'bg-blue-100 text-blue-800';
      case 'Responded': return 'bg-green-100 text-green-800';
      case 'Implemented': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Federal': return 'text-green-600';
      case 'State': return 'text-blue-600';
      case 'Local': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  const stats = {
    totalResponses: responses.length,
    totalEngagement: responses.reduce((sum, r) => sum + r.engagement.likes + r.engagement.replies + r.engagement.shares, 0),
    implementedPolicies: responses.filter(r => r.status === 'Implemented').length
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          💬 Community Responses
        </h1>
        <p className="text-lg text-gray-600">
          See how citizens are engaging with policy discussions and government decisions
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Responses</h3>
          <p className="text-3xl font-bold text-purple-600">{stats.totalResponses}</p>
          <p className="text-sm text-gray-600">Community submissions</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Engagement</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.totalEngagement}</p>
          <p className="text-sm text-gray-600">Likes, replies, and shares</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Policy Impact</h3>
          <p className="text-3xl font-bold text-green-600">{stats.implementedPolicies}</p>
          <p className="text-sm text-gray-600">Responses that led to action</p>
        </div>
      </div>

      {/* Filter Options */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Filter Responses</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <select className="border border-gray-300 rounded-lg px-3 py-2">
            <option>All Categories</option>
            <option>Federal</option>
            <option>State</option>
            <option>Local</option>
          </select>
          <select className="border border-gray-300 rounded-lg px-3 py-2">
            <option>All Statuses</option>
            <option>Under Review</option>
            <option>Acknowledged</option>
            <option>Responded</option>
            <option>Implemented</option>
          </select>
          <select className="border border-gray-300 rounded-lg px-3 py-2">
            <option>Recent First</option>
            <option>Oldest First</option>
            <option>Most Liked</option>
            <option>Most Discussed</option>
          </select>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Apply Filters
          </button>
        </div>
      </div>

      {/* Responses List */}
      <div className="space-y-6">
        {responses.map((response) => (
          <div key={response.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {response.title}
                  </h3>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(response.status)}`}>
                    {response.status}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                  <span className={`font-medium ${getCategoryColor(response.category)}`}>
                    {response.category}
                  </span>
                  <span>•</span>
                  <span>{response.submissionDate}</span>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {response.userResponse}
                </p>
                
                {/* Engagement Stats */}
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <span>👍</span>
                    <span>{response.engagement.likes} likes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>💬</span>
                    <span>{response.engagement.replies} replies</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>📤</span>
                    <span>{response.engagement.shares} shares</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex space-x-3">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors">
                  <span>👍</span>
                  <span className="text-sm">Like</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors">
                  <span>💬</span>
                  <span className="text-sm">Reply</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors">
                  <span>📤</span>
                  <span className="text-sm">Share</span>
                </button>
              </div>
              <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                View Full Discussion →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="mt-8 text-center">
        <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
          Load More Responses
        </button>
      </div>

      {/* Call to Action */}
      <div className="mt-12 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Add Your Voice to the Conversation
        </h2>
        <p className="text-gray-600 mb-6">
          Share your thoughts on current policies and help shape the future of your community.
        </p>
        <div className="space-x-4">
          <Link href="/articles" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors inline-block">
            Browse Current Issues
          </Link>
          <Link href="/feedback/submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block">
            Submit Feedback
          </Link>
        </div>
      </div>
    </div>
  );
}