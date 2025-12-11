"use client";
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type MarionCountyArticle = {
  id: string;
  title: string;
  summary: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  image: string;
  imageAlt: string;
  isVideo?: boolean;
};

const marionCountyArticles: MarionCountyArticle[] = [
  {
    id: 'marion-infrastructure-investment',
    title: 'Marion County Approves $89M Infrastructure Investment',
    summary: 'County commissioners approve major road repairs and bridge improvements across Indianapolis districts...',
    date: 'December 8, 2024',
    author: 'Marion County Board',
    category: 'Infrastructure',
    readTime: '4 min read',
    image: '/api/placeholder/400/128',
    imageAlt: 'Marion County Courthouse'
  },
  {
    id: 'sheriff-community-safety',
    title: 'Sheriff Forestal Launches New Community Safety Initiative',
    summary: 'Marion County Sheriff announces expanded community policing program for 2025...',
    date: 'December 5, 2024',
    author: "Sheriff's Office",
    category: 'Public Safety',
    readTime: '3 min read',
    image: '/videos/sheriff-community-meeting.mp4',
    imageAlt: 'Sheriff Community Meeting',
    isVideo: true
  },
  {
    id: 'mental-health-expansion',
    title: 'Marion County Health Department Expands Mental Health Services',
    summary: 'Dr. Virginia Caine announces new mental health clinics opening in underserved areas...',
    date: 'November 28, 2024',
    author: 'Public Health',
    category: 'Healthcare',
    readTime: '5 min read',
    image: '/api/placeholder/400/128',
    imageAlt: 'Marion County Health Department'
  },
  {
    id: 'eagle-creek-renovation',
    title: 'Eagle Creek Park Receives $12M Renovation Funding',
    summary: 'Marion County parks department announces major improvements to trails and facilities...',
    date: 'November 22, 2024',
    author: 'Parks & Recreation',
    category: 'Parks & Recreation',
    readTime: '3 min read',
    image: '/api/placeholder/400/128',
    imageAlt: 'Eagle Creek Park'
  }
];

function getCategoryColor(category: string) {
  switch (category) {
    case 'Infrastructure': return 'bg-orange-100 text-orange-800';
    case 'Public Safety': return 'bg-red-100 text-red-800';
    case 'Healthcare': return 'bg-purple-100 text-purple-800';
    case 'Parks & Recreation': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}

export default function CivicEngagementPage() {
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const articleId = searchParams ? searchParams.get('article') : null;
  const [showModal, setShowModal] = useState<boolean>(!!articleId);
  const [selectedArticle, setSelectedArticle] = useState<MarionCountyArticle | null>(null);

  useEffect(() => {
    if (articleId) {
      const found = marionCountyArticles.find(a => a.id === articleId) || null;
      setSelectedArticle(found);
      setShowModal(!!found);
    } else {
      setShowModal(false);
      setSelectedArticle(null);
    }
  }, [articleId]);

  // Local Marion County Officials
  const marionCountyOfficials = [
    {
      office: "Mayor",
      name: "Joe Hogsett",
      description: "Chief executive of Indianapolis",
      contact: "mayor@indy.gov",
      responsibilities: ["City Budget", "Department Oversight", "Policy Leadership", "Emergency Response"],
      term: "4 years"
    },
    {
      office: "Marion County Prosecutor",
      name: "Ryan Mears",
      description: "Chief law enforcement officer",
      contact: "prosecutor@indy.gov",
      responsibilities: ["Criminal Cases", "Public Safety", "Victim Services", "Legal Reform"],
      term: "4 years"
    },
    {
      office: "Marion County Sheriff",
      name: "Kerry Forestal",
      description: "County law enforcement leader",
      contact: "sheriff@indy.gov",
      responsibilities: ["Jail Operations", "Court Security", "Community Policing", "Emergency Response"],
      term: "4 years"
    },
    {
      office: "Marion County Clerk",
      name: "Kate Sweeney Bell",
      description: "Voter registration and records",
      contact: "clerk@indy.gov",
      responsibilities: ["Elections", "Marriage Licenses", "Public Records", "Voter Education"],
      term: "4 years"
    }
  ];

  // Indiana State Officials
  const indianaStateOfficials = [
    {
      office: "Governor",
      name: "Eric Holcomb",
      party: "Republican",
      term: "2017-2025",
      contact: "gov.in.gov",
      responsibilities: ["State Budget", "Executive Orders", "Emergency Management", "Agency Oversight"]
    },
    {
      office: "Lieutenant Governor",
      name: "Suzanne Crouch",
      party: "Republican",
      term: "2017-2025",
      contact: "gov.in.gov",
      responsibilities: ["Agriculture & Rural Development", "Tourism", "Community Development"]
    },
    {
      office: "Attorney General",
      name: "Todd Rokita",
      party: "Republican",
      term: "2021-2025",
      contact: "in.gov/attorneygeneral",
      responsibilities: ["Legal Counsel", "Consumer Protection", "Criminal Appeals"]
    },
    {
      office: "Secretary of State",
      name: "Diego Morales",
      party: "Republican", 
      term: "2023-2027",
      contact: "in.gov/sos",
      responsibilities: ["Elections", "Business Registration", "Securities"]
    }
  ];

  // Federal Officials
  const federalOfficials = [
    {
      office: "President",
      name: "Donald J. Trump",
      term: "2025-2029",
      contact: "whitehouse.gov",
      responsibilities: ["Commander in Chief", "Foreign Policy", "Federal Agencies"]
    },
    {
      office: "Vice President", 
      name: "J.D. Vance",
      term: "2025-2029",
      contact: "whitehouse.gov/contact",
      responsibilities: ["Senate President", "Presidential Succession", "Executive Duties"]
    },
    {
      office: "Indiana Senator",
      name: "Todd Young",
      party: "Republican",
      term: "2017-2023",
      contact: "young.senate.gov",
      responsibilities: ["Federal Legislation", "Indiana Interests", "Committee Work"]
    },
    {
      office: "Indiana Senator",
      name: "Mike Braun", 
      party: "Republican",
      term: "2019-2025",
      contact: "braun.senate.gov",
      responsibilities: ["Federal Legislation", "Indiana Interests", "Committee Work"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Modal for Article */}
      {showModal && selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl font-bold"
              onClick={() => {
                window.history.replaceState(null, '', '/civic');
                setShowModal(false);
              }}
              aria-label="Close"
            >
              ×
            </button>
            <div className="mb-4">
              {selectedArticle.isVideo ? (
                <video className="w-full rounded-lg" controls poster="/api/placeholder/400/128">
                  <source src={selectedArticle.image} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img src={selectedArticle.image} alt={selectedArticle.imageAlt} className="w-full rounded-lg" />
              )}
            </div>
            <span className={`px-3 py-1 text-sm font-medium rounded-full mr-3 ${getCategoryColor(selectedArticle.category)}`}>
              {selectedArticle.category}
            </span>
            <span className="text-sm text-gray-500">{selectedArticle.readTime}</span>
            <h2 className="text-2xl font-bold text-gray-900 mt-2 mb-2">{selectedArticle.title}</h2>
            <div className="flex items-center text-sm text-gray-500 space-x-4 mb-2">
              <span>{selectedArticle.author}</span>
              <span>•</span>
              <span>{selectedArticle.date}</span>
            </div>
            <p className="text-gray-700 text-base mb-2">{selectedArticle.summary}</p>
          </div>
        </div>
      )}

      {/* State - Indiana */}
      <div className="mb-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-blue-900 mb-2">Indiana State</h2>
          <p className="text-gray-600">Your state government representatives</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {indianaStateOfficials.map((official, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">{official.office}</h3>
              <p className="font-medium text-gray-900 mb-1">{official.name}</p>
              <p className="text-sm text-blue-600 mb-2">({official.party})</p>
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-700 mb-1">Key Responsibilities:</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  {official.responsibilities.slice(0, 2).map((resp, i) => (
                    <li key={i}>• {resp}</li>
                  ))}
                </ul>
              </div>
              <div className="text-xs text-blue-600">
                <p className="font-medium">Contact: {official.contact}</p>
                <p>Term: {official.term}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <Link 
            href="/civic/state" 
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Indiana State Articles →
          </Link>
        </div>
      </div>

      {/* Federal - United States */}
      <div className="mb-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-green-900 mb-2">United States (Federal)</h2>
          <p className="text-gray-600">Your federal government representatives</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {federalOfficials.map((official, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
              <h3 className="text-lg font-semibold text-green-900 mb-2">{official.office}</h3>
              <p className="font-medium text-gray-900 mb-1">{official.name}</p>
              {official.party && (
                <p className="text-sm text-green-600 mb-2">({official.party})</p>
              )}
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-700 mb-1">Key Responsibilities:</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  {official.responsibilities.slice(0, 2).map((resp, i) => (
                    <li key={i}>• {resp}</li>
                  ))}
                </ul>
              </div>
              <div className="text-xs text-green-600">
                <p className="font-medium">Contact: {official.contact}</p>
                <p>Term: {official.term}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <Link 
            href="/civic/federal" 
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            View Federal Articles →
          </Link>
        </div>
      </div>

      {/* All Articles Link */}
      <div className="bg-gray-50 rounded-lg p-8 text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          📰 Browse All Government News
        </h3>
        <p className="text-gray-600 mb-4">
          Stay informed about all levels of government activity
        </p>
        <Link 
          href="/articles" 
          className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors"
        >
          View All Articles
        </Link>
      </div>
    </div>
  );
}