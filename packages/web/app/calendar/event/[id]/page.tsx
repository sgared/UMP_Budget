import Link from 'next/link';

export default function EventDetailsPage({ params }: { params: { id: string } }) {
  // Mock event data - in real app this would come from an API
  const event = {
    id: parseInt(params.id),
    title: "Congressional Committee Hearing",
    description: "Review of proposed healthcare legislation and community impact assessment",
    fullDescription: "This comprehensive hearing will review the proposed Healthcare Accessibility Act of 2024, focusing on expanding healthcare access to underserved communities. The committee will examine budget implications, implementation timelines, and expected outcomes. Public input is encouraged on all aspects of the legislation.",
    date: "2024-12-15",
    time: "10:00 AM - 3:00 PM",
    type: "Federal",
    location: "Rayburn House Office Building, Room 2123",
    virtualLink: "https://congress.gov/committee-hearing-live",
    participationMethod: "Public Comments",
    deadline: "2024-12-13",
    category: "Healthcare",
    organizer: {
      name: "House Committee on Health and Human Services",
      contact: "healthcommittee@house.gov",
      phone: "(202) 225-4321"
    },
    agenda: [
      {
        time: "10:00 AM",
        item: "Opening Statements",
        presenter: "Committee Chair"
      },
      {
        time: "10:30 AM",
        item: "Expert Panel Discussion",
        presenter: "Healthcare Policy Experts"
      },
      {
        time: "12:00 PM",
        item: "Lunch Break",
        presenter: ""
      },
      {
        time: "1:00 PM",
        item: "Public Comment Period",
        presenter: "Community Members"
      },
      {
        time: "2:30 PM",
        item: "Committee Discussion & Next Steps",
        presenter: "Committee Members"
      }
    ],
    documents: [
      {
        name: "Healthcare Accessibility Act Draft",
        type: "PDF",
        size: "2.4 MB",
        url: "#"
      },
      {
        name: "Budget Impact Analysis",
        type: "PDF",
        size: "1.8 MB",
        url: "#"
      },
      {
        name: "Community Input Summary",
        type: "PDF",
        size: "956 KB",
        url: "#"
      }
    ],
    relatedEvents: [
      {
        id: 2,
        title: "State Budget Review Meeting",
        date: "2024-12-18",
        type: "State"
      },
      {
        id: 5,
        title: "Healthcare Town Hall",
        date: "2024-12-22",
        type: "Local"
      }
    ]
  };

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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-700">Home</Link>
          <span>→</span>
          <Link href="/calendar" className="hover:text-gray-700">Calendar</Link>
          <span>→</span>
          <span className="text-gray-900">Event Details</span>
        </div>
      </nav>

      {/* Event Header */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <h1 className="text-3xl font-bold text-gray-900">
                {event.title}
              </h1>
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTypeColor(event.type)}`}>
                {event.type}
              </span>
              {isUrgent(event.deadline) && (
                <span className="bg-red-100 text-red-800 px-3 py-1 text-sm font-medium rounded-full">
                  Urgent Deadline
                </span>
              )}
            </div>
            <p className="text-lg text-gray-600 mb-6">{event.description}</p>
            
            {/* Key Details */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-xl">📅</span>
                  <div>
                    <p className="font-semibold text-gray-900">{event.date}</p>
                    <p className="text-gray-600">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-xl">📍</span>
                  <div>
                    <p className="font-semibold text-gray-900">{event.location}</p>
                    <Link href={event.virtualLink} className="text-purple-600 hover:text-purple-700 text-sm">
                      Join Virtual Session →
                    </Link>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-xl">💬</span>
                  <div>
                    <p className="font-semibold text-gray-900">{event.participationMethod}</p>
                    <p className="text-gray-600">How to participate</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-xl">⏰</span>
                  <div>
                    <p className="font-semibold text-gray-900">Deadline: {event.deadline}</p>
                    <p className="text-gray-600">Registration/submission deadline</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-6 border-t border-gray-200">
          <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
            Register to Participate
          </button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Submit Written Comment
          </button>
          <button className="bg-gray-200 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-300 transition-colors">
            Add to Calendar
          </button>
          <button className="bg-gray-200 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-300 transition-colors">
            Share Event
          </button>
        </div>
      </div>

      {/* Event Details Tabs */}
      <div className="bg-white rounded-lg shadow-md mb-8">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button className="py-4 px-1 border-b-2 border-purple-500 font-medium text-sm text-purple-600">
              Overview
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent font-medium text-sm text-gray-500 hover:text-gray-700">
              Agenda
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent font-medium text-sm text-gray-500 hover:text-gray-700">
              Documents
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent font-medium text-sm text-gray-500 hover:text-gray-700">
              Organizer
            </button>
          </nav>
        </div>

        <div className="p-6">
          {/* Overview Tab Content */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Event Overview</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              {event.fullDescription}
            </p>

            {/* Agenda Preview */}
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Event Agenda</h3>
            <div className="space-y-3">
              {event.agenda.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm font-medium text-purple-600 min-w-0 flex-shrink-0">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{item.item}</p>
                    {item.presenter && (
                      <p className="text-sm text-gray-600">{item.presenter}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Documents Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📄 Related Documents</h2>
        <div className="space-y-3">
          {event.documents.map((doc, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-xl">📄</span>
                <div>
                  <p className="font-medium text-gray-900">{doc.name}</p>
                  <p className="text-sm text-gray-600">{doc.type} • {doc.size}</p>
                </div>
              </div>
              <button className="text-purple-600 hover:text-purple-700 font-medium">
                Download
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Organizer Information */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📞 Event Organizer</h2>
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">{event.organizer.name}</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>Email: <a href={`mailto:${event.organizer.contact}`} className="text-purple-600 hover:text-purple-700">{event.organizer.contact}</a></p>
            <p>Phone: <a href={`tel:${event.organizer.phone}`} className="text-purple-600 hover:text-purple-700">{event.organizer.phone}</a></p>
          </div>
        </div>
      </div>

      {/* Related Events */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">🔗 Related Events</h2>
        <div className="space-y-3">
          {event.relatedEvents.map((relatedEvent) => (
            <Link 
              key={relatedEvent.id}
              href={`/calendar/event/${relatedEvent.id}`}
              className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{relatedEvent.title}</h3>
                  <p className="text-sm text-gray-600">{relatedEvent.date}</p>
                </div>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTypeColor(relatedEvent.type)}`}>
                  {relatedEvent.type}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="mt-8 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Ready to Participate?
        </h2>
        <p className="text-gray-600 mb-6">
          Your voice matters in shaping policy decisions that affect your community.
        </p>
        <div className="space-x-4">
          <Link href="/feedback/submit" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors inline-block">
            Submit Feedback
          </Link>
          <Link href="/calendar" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block">
            View All Events
          </Link>
        </div>
      </div>
    </div>
  );
}