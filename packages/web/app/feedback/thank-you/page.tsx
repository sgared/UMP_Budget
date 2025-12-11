import Link from 'next/link';

export default function ThankYouPage() {
  const nextSteps = [
    {
      title: "Your Voice Matters",
      description: "Your feedback has been recorded and will be included in our policy analysis report.",
      icon: "📝"
    },
    {
      title: "Stay Engaged", 
      description: "Follow up on this issue and track how your representatives respond to citizen input.",
      icon: "👀"
    },
    {
      title: "Spread the Word",
      description: "Encourage others in your community to participate in the democratic process.",
      icon: "📢"
    }
  ];

  const quickActions = [
    {
      title: "Contact Representatives",
      description: "Reach out directly to your elected officials",
      link: "/account/representatives",
      color: "purple"
    },
    {
      title: "Read More Articles",
      description: "Stay informed about current issues",
      link: "/articles", 
      color: "blue"
    },
    {
      title: "View Your Activity",
      description: "Track your civic engagement history",
      link: "/account/responses",
      color: "green"
    }
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Thank You Message */}
      <div className="text-center mb-12">
        <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">🎉</span>
        </div>
        <h1 className="text-4xl font-bold text-purple-600 mb-4">
          Thank you!
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Your feedback has been submitted successfully. Your voice contributes to a more transparent 
          and responsive democracy.
        </p>
      </div>

      {/* What Happens Next */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          What Happens Next?
        </h2>
        <div className="space-y-6">
          {nextSteps.map((step, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">{step.icon}</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">
          Continue Your Civic Journey
        </h2>
        <div className="space-y-4">
          {quickActions.map((action, index) => (
            <Link key={index} href={action.link} className="block group">
              <div className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                action.color === 'purple' ? 'border-purple-200 hover:border-purple-300 bg-purple-50' :
                action.color === 'blue' ? 'border-blue-200 hover:border-blue-300 bg-blue-50' :
                action.color === 'green' ? 'border-green-200 hover:border-green-300 bg-green-50' :
                'border-gray-200 hover:border-gray-300 bg-gray-50'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className={`font-semibold group-hover:text-opacity-80 ${
                      action.color === 'purple' ? 'text-purple-900' :
                      action.color === 'blue' ? 'text-blue-900' :
                      action.color === 'green' ? 'text-green-900' :
                      'text-gray-900'
                    }`}>
                      {action.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {action.description}
                    </p>
                  </div>
                  <div className={`opacity-0 group-hover:opacity-100 transition-opacity ${
                    action.color === 'purple' ? 'text-purple-600' :
                    action.color === 'blue' ? 'text-blue-600' :
                    action.color === 'green' ? 'text-green-600' :
                    'text-gray-600'
                  }`}>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Additional Resources */}
      <div className="bg-gray-50 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Want to Do More?
        </h3>
        <p className="text-gray-600 mb-4">
          Explore opportunities to get more involved in your community and government.
        </p>
        <div className="space-y-2">
          <Link href="/account/running" className="block text-purple-600 hover:text-purple-700 font-medium">
            Learn About Running for Office →
          </Link>
          <Link href="/civic" className="block text-purple-600 hover:text-purple-700 font-medium">
            Explore Civic Engagement Tools →
          </Link>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="mt-12 flex justify-center space-x-6">
        <Link href="/" className="text-gray-500 hover:text-purple-600 transition-colors">
          🏠 Home
        </Link>
        <Link href="/articles" className="text-gray-500 hover:text-purple-600 transition-colors">
          📰 Articles
        </Link>
        <Link href="/account" className="text-gray-500 hover:text-purple-600 transition-colors">
          👤 Account
        </Link>
        <Link href="/civic" className="text-gray-500 hover:text-purple-600 transition-colors">
          🗳️ Civic
        </Link>
      </div>
    </div>
  );
}