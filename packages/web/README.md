# UnionMorePerfect - Clean Architecture

A focused government budget transparency and civic engagement platform built with Next.js 14.

## 🎯 Project Overview

UnionMorePerfect helps citizens understand government spending and engage with their elected representatives at all levels of government. The application provides clear, accessible information about budgets and makes civic participation easier.

## 🏗️ Architecture

### Clean Separation of Concerns

The application is organized into two main sections:

**📊 Budget Analysis** (`/budget/`)
- Federal budget overview and details
- State-level budget analysis  
- Local government spending
- Cross-level budget comparisons
- Money flow visualizations

**🏛️ Civic Engagement** (`/civic/`)
- Representative directory and contact info
- Voting information and registration
- Meeting schedules and agendas
- Action items and advocacy tools

### Directory Structure

```
packages/web/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout
│   ├── budget/                   # Budget analysis section
│   │   ├── layout.tsx            # Budget section layout
│   │   ├── page.tsx              # Budget overview
│   │   ├── federal/              # Federal budget pages
│   │   ├── state/[state]/        # State-specific budgets
│   │   ├── county/[county]/      # County-level budgets
│   │   ├── city/[city]/          # City-level budgets
│   │   ├── compare/              # Budget comparison tools
│   │   ├── flows/                # Money flow analysis
│   │   └── calculator/           # Budget impact calculators
│   └── civic/                    # Civic engagement section
│       ├── layout.tsx            # Civic section layout
│       ├── page.tsx              # Civic overview
│       ├── representatives/      # Representative directory
│       ├── voting/               # Voting information
│       ├── contact/              # Contact tools
│       ├── meetings/             # Meeting schedules
│       └── action/               # Action items
├── components/                   # Reusable UI components
│   ├── layout/                   # Layout components
│   ├── shared/                   # Shared components
│   ├── budget/                   # Budget-specific components
│   │   └── visualizations/       # Charts and graphs
│   └── civic/                    # Civic engagement components
├── lib/                          # Shared utilities and logic
│   ├── data/                     # Data fetching and management
│   │   ├── budgets/              # Budget data services
│   │   ├── flows/                # Money flow data
│   │   ├── representatives/      # Representative data
│   │   └── reference/            # Reference data (districts, etc.)
│   ├── utils/                    # Utility functions
│   ├── hooks/                    # Custom React hooks
│   ├── constants/                # Application constants
│   └── types/                    # TypeScript type definitions
├── public/                       # Static assets
│   ├── images/                   # Images and graphics
│   ├── icons/                    # Icons and logos
│   └── data/                     # Static data files
└── docs/                         # Documentation
    └── features/                 # Feature documentation
```

## ✨ Key Features

### Budget Transparency
- **Multi-level Analysis**: Federal, state, and local budget breakdowns
- **Comparative Views**: Side-by-side budget comparisons
- **Flow Tracking**: Follow money from collection to spending
- **Impact Calculators**: See how spending affects your community

### Civic Engagement
- **Representative Directory**: Find and contact your elected officials
- **Voting Tools**: Registration, polling locations, ballot information
- **Meeting Attendance**: Track local government meetings and agendas
- **Action Center**: Participate in advocacy campaigns and initiatives

### User Experience
- **Clean Navigation**: Clear separation between budget analysis and civic tools
- **Responsive Design**: Works on desktop and mobile devices
- **Accessibility**: Built with accessibility best practices
- **Performance**: Optimized for fast loading and interaction

## 🚀 Development

### Getting Started

1. **Install Dependencies**
   ```bash
   cd packages/web
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   ```
   http://localhost:3001
   ```

### Project Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Technology Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Build Tool**: Turbo (monorepo)
- **Package Manager**: pnpm

## 🎨 Design Principles

### Focused Purpose
Each section has a clear, specific purpose:
- Budget section focuses purely on financial transparency
- Civic section focuses purely on engagement and participation

### Clean Navigation
- Top-level navigation between Budget and Civic sections
- Section-specific navigation within each area
- Clear visual hierarchy and consistent patterns

### Data-Driven
- All budget information backed by official government sources
- Representative information updated from official directories
- Transparent data sourcing and methodology

### Accessibility First
- Semantic HTML structure
- ARIA labels and descriptions
- Keyboard navigation support
- Screen reader compatibility

## 🔄 Data Integration

### Current State
- Static data for demonstration and development
- Sample budget figures and representative information
- Mock API responses and data structures

### Future Integration
- Real-time government budget APIs
- Official representative directories
- Voting registration APIs
- Meeting calendar integrations

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop browsers (1200px+)
- Tablets (768px - 1199px)
- Mobile devices (320px - 767px)

## 🔐 Security & Privacy

- No user data collection without explicit consent
- Secure communication with government APIs
- Privacy-focused analytics and tracking
- Transparent data usage policies

## 🤝 Contributing

This project follows clean architecture principles:

1. **Feature-First Organization**: Group related functionality together
2. **Separation of Concerns**: Budget and civic features are independent
3. **Reusable Components**: Shared UI components for consistency
4. **Type Safety**: Full TypeScript coverage
5. **Clean Code**: Readable, maintainable, well-documented code

## 📄 License

Open source project dedicated to improving government transparency and civic engagement.

---

**Built for democracy. Designed for citizens. Powered by transparency.**