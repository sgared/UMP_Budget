import Link from 'next/link';

export default function RunningForOfficePage() {
  const steps = [
    {
      step: 1,
      title: "Confirm Name",
      description: "Verify your legal name for ballot purposes",
      status: "completed"
    },
    {
      step: 2,
      title: "Choose Position",
      description: "Select the office you want to run for",
      status: "current"
    },
    {
      step: 3,
      title: "Stance Statement",
      description: "Prepare your platform and policy positions",
      status: "pending"
    }
  ];

  const positions = [
    {
      level: "Local",
      offices: ["City Council", "Mayor", "School Board", "County Commissioner"],
      requirements: ["Residency", "Age 18+", "Filing Fee", "Petition Signatures"],
      color: "purple"
    },
    {
      level: "State", 
      offices: ["State Representative", "State Senator", "Governor", "Attorney General"],
      requirements: ["State Residency", "Age 21+", "Filing Fee", "Petition Signatures"],
      color: "blue"
    },
    {
      level: "Federal",
      offices: ["U.S. Representative", "U.S. Senator", "President"],
      requirements: ["Citizenship", "Age Requirements", "Residency", "Filing Fee"],
      color: "green"
    }
  ];

  const resources = [
    {
      title: "Candidate Guide",
      description: "Complete guide to running for office",
      icon: "📖",
      link: "#"
    },
    {
      title: "Filing Requirements",
      description: "Legal requirements and deadlines",
      icon: "📋",
      link: "#"
    },
    {
      title: "Campaign Finance",
      description: "Understanding fundraising rules",
      icon: "💰",
      link: "#"
    },
    {
      title: "Voter Education",
      description: "How to reach your constituents",
      icon: "🗳️",
      link: "#"
    }
  ];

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
          🗳️ Running for Office
        </h1>
        <p className="text-lg text-gray-600">
          Learn about candidacy requirements and the electoral process
        </p>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Candidacy Process</h2>
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                step.status === 'completed' ? 'bg-green-500 text-white' :
                step.status === 'current' ? 'bg-purple-500 text-white' :
                'bg-gray-300 text-gray-600'
              }`}>
                {step.status === 'completed' ? '✓' : step.step}
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold ${
                  step.status === 'current' ? 'text-purple-600' : 'text-gray-900'
                }`}>
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
              {step.status === 'current' && (
                <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                  Continue
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Office Levels */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Positions</h2>
        <div className="space-y-6">
          {positions.map((position, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className={`text-xl font-bold mb-4 ${
                position.color === 'purple' ? 'text-purple-600' :
                position.color === 'blue' ? 'text-blue-600' :
                position.color === 'green' ? 'text-green-600' : 'text-gray-600'
              }`}>
                {position.level} Offices
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Available Positions:</h4>
                  <ul className="space-y-1">
                    {position.offices.map((office, idx) => (
                      <li key={idx} className="text-gray-600">• {office}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Basic Requirements:</h4>
                  <ul className="space-y-1">
                    {position.requirements.map((req, idx) => (
                      <li key={idx} className="text-gray-600">• {req}</li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="mt-4">
                <button className={`px-4 py-2 rounded-lg text-white transition-colors ${
                  position.color === 'purple' ? 'bg-purple-600 hover:bg-purple-700' :
                  position.color === 'blue' ? 'bg-blue-600 hover:bg-blue-700' :
                  position.color === 'green' ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600'
                }`}>
                  Learn More About {position.level} Positions
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Candidate Resources</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource, index) => (
            <Link key={index} href={resource.link} className="block group">
              <div className="text-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:shadow-md transition-all">
                <div className="text-3xl mb-3">{resource.icon}</div>
                <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 mb-2">
                  {resource.title}
                </h3>
                <p className="text-sm text-gray-600">{resource.description}</p>
                <div className="text-purple-600 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}