import Link from 'next/link';

export default function CalendarPage() {
  const events = [
    {
      id: 1,
      title: "Congressional Committee Hearing",
      description: "Review of proposed healthcare legislation",
      date: "2024-12-15",
      time: "10:00 AM",
      type: "Federal",
      location: "Washington D.C.",
      participationMethod: "Public Comments",
      deadline: "2024-12-13",
      category: "Healthcare"
    },
    {
      id: 2,
      title: "State Budget Review Meeting",
      description: "Public input session on education funding allocation",
      date: "2024-12-18",
      time: "2:00 PM",
      type: "State",
      location: "State Capitol",
      participationMethod: "In-Person & Virtual",
      deadline: "2024-12-16",
      category: "Education"
    },
    {
      id: 3,
      title: "City Council Meeting",
      description: "Discussion on local park development and community safety",
      date: "2024-12-20",
      time: "7:00 PM",
      type: "Local",
      location: "City Hall",
      participationMethod: "Public Speaking",
      deadline: "2024-12-19",
      category: "Community"
    },
    {
      id: 4,
      title: "Public Forum on Immigration",
      description: "Community discussion on immigration policy impacts",
      date: "2024-12-22",
      time: "6:00 PM",
      type: "Federal",
      location: "Community Center",
      participationMethod: "Open Discussion",
      deadline: "2024-12-21",
      category: "Immigration"
    }
  ];

  const upcomingEvents = events.filter(event => new Date(event.date) >= new Date());
  const todaysDate = new Date().toISOString().split('T')[0];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Federal': return 'bg-green-100 text-green-800';
      case 'State': return 'bg-blue-100 text-blue-800';
      case 'Local': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isUrgent = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 2;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          📅 Civic Calendar
        </h1>
        <p className="text-lg text-gray-600">
          Stay informed about upcoming government meetings, public hearings, and civic engagement opportunities
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Events</h3>
          <p className="text-3xl font-bold text-purple-600">{upcomingEvents.length}</p>
          <p className="text-sm text-gray-600">This month</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Federal Events</h3>
          <p className="text-3xl font-bold text-green-600">
            {upcomingEvents.filter(e => e.type === 'Federal').length}
          </p>
          <p className="text-sm text-gray-600">Congressional sessions</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">State Events</h3>
          <p className="text-3xl font-bold text-blue-600">
            {upcomingEvents.filter(e => e.type === 'State').length}
          </p>
          <p className="text-sm text-gray-600">State legislature</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Local Events</h3>
          <p className="text-3xl font-bold text-purple-600">
            {upcomingEvents.filter(e => e.type === 'Local').length}
          </p>
          <p className="text-sm text-gray-600">City/County meetings</p>
        </div>
      </div>

      {/* Urgent Deadlines Alert */}
      {upcomingEvents.some(event => isUrgent(event.deadline)) && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
          <div className="flex items-center mb-4">
            <span className="text-2xl mr-3">⚠️</span>
            <h2 className="text-xl font-bold text-red-800">Urgent: Participation Deadlines Approaching</h2>
          </div>
          <div className="space-y-3">
            {upcomingEvents
              .filter(event => isUrgent(event.deadline))
              .map(event => (
                <div key={event.id} className="flex items-center justify-between bg-white rounded-lg p-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{event.title}</h3>
                    <p className="text-sm text-red-600">Deadline: {event.deadline}</p>
                  </div>
                  <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                    Participate Now
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Calendar View Options */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Calendar View</h2>
          <div className="flex space-x-2">
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
              Month
            </button>
            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
              Week
            </button>
            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
              List
            </button>
          </div>
        </div>
        
        {/* Filter Options */}
        <div className="grid md:grid-cols-4 gap-4">
          <select className="border border-gray-300 rounded-lg px-3 py-2">
            <option>All Levels</option>
            <option>Federal</option>
            <option>State</option>
            <option>Local</option>
          </select>
          <select className="border border-gray-300 rounded-lg px-3 py-2">
            <option>All Categories</option>
            <option>Healthcare</option>
            <option>Education</option>
            <option>Community</option>
            <option>Immigration</option>
          </select>
          <select className="border border-gray-300 rounded-lg px-3 py-2">
            <option>All Methods</option>
            <option>Public Comments</option>
            <option>In-Person</option>
            <option>Virtual</option>
            <option>Open Discussion</option>
          </select>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Apply Filters
          </button>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Upcoming Events</h2>
        
        {upcomingEvents.map((event) => (
          <div key={event.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {event.title}
                  </h3>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTypeColor(event.type)}`}>
                    {event.type}
                  </span>
                  {isUrgent(event.deadline) && (
                    <span className="bg-red-100 text-red-800 px-3 py-1 text-sm font-medium rounded-full">
                      Urgent
                    </span>
                  )}
                </div>
                
                <p className="text-gray-700 mb-4">{event.description}</p>
                
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                      <span>📅</span>
                      <span>{event.date} at {event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                      <span>📍</span>
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span>🏷️</span>
                      <span>{event.category}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                      <span>💬</span>
                      <span>{event.participationMethod}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span>⏰</span>
                      <span>Participation deadline: {event.deadline}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex space-x-3">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors">
                  <span>🔔</span>
                  <span className="text-sm">Set Reminder</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors">
                  <span>📤</span>
                  <span className="text-sm">Share</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors">
                  <span>📋</span>
                  <span className="text-sm">Add to Calendar</span>
                </button>
              </div>
              <div className="flex space-x-3">
                <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                  More Details
                </button>
                <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                  Participate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Participation Guide */}
      <div className="mt-12 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          How to Participate in Government Events
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">📝 Prepare Your Input</h3>
            <p className="text-gray-600">
              Research the topic, prepare key points, and consider the impact on your community.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">🗣️ Make Your Voice Heard</h3>
            <p className="text-gray-600">
              Attend meetings, submit written comments, or participate virtually to share your perspective.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">📊 Track Progress</h3>
            <p className="text-gray-600">
              Follow up on decisions, track policy changes, and stay engaged with ongoing discussions.
            </p>
          </div>
        </div>
        <div className="mt-6 text-center">
          <Link href="/civic" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors inline-block">
            Learn More About Civic Engagement
          </Link>
        </div>
      </div>
    </div>
  );
}