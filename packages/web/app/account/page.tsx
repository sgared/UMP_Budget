import Link from 'next/link';

export default function AccountPage() {
  const userProfile = {
    name: "Demo User",
    birthday: "15/1/2007",
    location: "County At Ward 1",
    joinDate: "Member since 2024"
  };

  const accountFeatures = [
    {
      title: "My Representatives",
      description: "View and contact your elected officials",
      icon: "👥",
      link: "/account/representatives"
    },
    {
      title: "Running for Office",
      description: "Learn about candidacy requirements",
      icon: "🗳️",
      link: "/account/running"
    },
    {
      title: "My Responses",
      description: "Track your civic engagement history",
      icon: "📝",
      link: "/account/responses"
    },
    {
      title: "Settings",
      description: "Manage your account preferences",
      icon: "⚙️",
      link: "/account/settings"
    }
  ];

  const recentActivity = [
    { action: "Contacted Representative", date: "2 days ago", type: "Federal" },
    { action: "Attended Town Hall", date: "1 week ago", type: "Local" },
    { action: "Voted in Election", date: "2 weeks ago", type: "State" },
    { action: "Submitted Feedback", date: "3 weeks ago", type: "Federal" }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          👤 My Account
        </h1>
        <p className="text-lg text-gray-600">
          Manage your civic engagement profile and activities
        </p>
      </div>

      {/* Profile Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center mb-6">
          <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mr-6">
            <span className="text-3xl">👤</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{userProfile.name}</h2>
            <p className="text-gray-600">Birthday: {userProfile.birthday}</p>
            <p className="text-gray-600">{userProfile.location}</p>
            <p className="text-sm text-purple-600">{userProfile.joinDate}</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-purple-50 rounded-lg p-4">
            <h3 className="font-semibold text-purple-900 mb-2">Civic Engagement Level</h3>
            <div className="flex items-center">
              <div className="flex-1 bg-purple-200 rounded-full h-2 mr-3">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
              <span className="text-purple-600 font-medium">Active</span>
            </div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Interactions This Month</h3>
            <p className="text-2xl font-bold text-blue-600">12</p>
            <p className="text-sm text-blue-700">+3 from last month</p>
          </div>
        </div>
      </div>

      {/* Account Features */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Features</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {accountFeatures.map((feature, index) => (
            <Link key={index} href={feature.link} className="block group">
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start">
                  <div className="text-3xl mr-4">{feature.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {feature.description}
                    </p>
                    <div className="text-purple-600 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      View details →
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-3 ${
                  activity.type === 'Federal' ? 'bg-green-500' :
                  activity.type === 'State' ? 'bg-blue-500' : 'bg-purple-500'
                }`}></div>
                <div>
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.type} Level</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">{activity.date}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link href="/account/responses" className="text-purple-600 hover:text-purple-700 font-medium">
            View All Activity →
          </Link>
        </div>
      </div>
    </div>
  );
}