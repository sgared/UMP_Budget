# UnionApp - Government Budget Transparency Platform

UnionApp is a comprehensive platform for government budget transparency, enabling citizens to understand how their tax dollars flow through all levels of government - from federal to local.

## 🌟 Features

### Multi-Level Government Tracking
- **Federal**: Track $6.8T federal budget and major programs
- **State**: Monitor state budgets and revenue sources
- **County**: Local county spending and services
- **City**: Municipal budgets and departments
- **Township**: Local government finances

### Interactive Visualizations
- **Money Flow Diagrams**: Sankey charts showing federal → state → local transfers
- **Budget Treemaps**: Hierarchical spending visualization
- **Interactive Maps**: Geographic budget distribution
- **Trend Analysis**: Historical budget patterns

### Personal Finance Tools
- **Tax Calculator**: Estimate contributions at all government levels
- **Service Estimator**: Value of services received vs taxes paid
- **Impact Analyzer**: How budget changes affect you
- **Comparison Tool**: Compare jurisdictions side-by-side

### Civic Engagement
- **Alert System**: Budget hearings, votes, and changes
- **Official Directory**: Contact elected representatives
- **FOIA Generator**: Request government documents
- **Public Forums**: Discuss budget priorities with neighbors

## 🏗️ Architecture

### Monorepo Structure
```
UnionApp/
├── api/                    # Backend API services
├── apps/
│   ├── mobile/            # Expo React Native app
│   └── web/               # Next.js web application
├── modules/
│   ├── budget/            # Core budget functionality
│   ├── civic/             # Civic engagement features
│   └── shared/            # Shared components and utilities
├── data/                  # Government data and schemas
└── docs/                  # Documentation
```

### Technology Stack
- **Frontend**: Next.js 14, React Native (Expo), TypeScript, Tailwind CSS
- **Backend**: Node.js, Next.js API routes
- **Data**: JSON files, external APIs (USASpending.gov, Census Bureau)
- **State Management**: Zustand
- **Visualization**: D3.js, Chart.js, Python (matplotlib, seaborn)
- **Deployment**: Vercel, Expo Application Services

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm
- Python 3.9+ (for data processing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/unionapp.git
   cd unionapp
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your API keys
   ```

4. **Start development servers**
   ```bash
   # Web application
   cd apps/web
   pnpm dev
   
   # Mobile application
   cd apps/mobile
   pnpm start
   ```

### Development Workflow

1. **Web Development**: Visit http://localhost:3000
2. **Mobile Development**: Use Expo Go app or simulator
3. **API Testing**: Use `/api` endpoints for data access
4. **Data Updates**: Run data ingestion scripts in `/scripts`

## 📊 Data Sources

### Federal Data
- **USASpending.gov**: Federal spending and contracts
- **Treasury.gov**: Debt and fiscal data
- **CBO.gov**: Budget projections and analysis
- **OMB.gov**: Office of Management and Budget reports

### State & Local Data
- **Census Bureau**: Census of Governments
- **State Open Data Portals**: 50 state government portals
- **Municipal Websites**: City and county budget documents
- **Financial Transparency Sites**: State-specific platforms

### Data Pipeline
1. **Ingestion**: Automated data collection scripts
2. **Processing**: Data cleaning and standardization
3. **Validation**: Schema validation and quality checks
4. **Storage**: JSON files with version control
5. **API Layer**: RESTful endpoints for frontend consumption

## 🏛️ Government Integration

### Supported Jurisdictions
- **All 50 States**: Complete budget data and flows
- **3,143 Counties**: Major county budgets and services
- **19,495 Cities**: Municipal spending and departments
- **16,253 Townships**: Local government finances

### Data Coverage
- **Budget Years**: 2010-2024 (historical) + current
- **Update Frequency**: 
  - Federal: Daily (via USASpending API)
  - States: Weekly (budget portal monitoring)
  - Local: Monthly (document parsing)

## 🛠️ Development

### Project Commands
```bash
# Development
pnpm dev          # Start all development servers
pnpm build        # Build all applications
pnpm test         # Run test suites
pnpm lint         # Code linting and formatting

# Data Management
pnpm data:sync    # Sync government data
pnpm data:validate # Validate data schemas
pnpm data:backup   # Backup current data

# Deployment
pnpm deploy:web    # Deploy web app to Vercel
pnpm deploy:mobile # Deploy mobile app via EAS
```

### Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Make changes** and add tests
4. **Run linting**: `pnpm lint`
5. **Run tests**: `pnpm test`
6. **Submit pull request**

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Airbnb configuration with custom rules
- **Prettier**: Consistent code formatting
- **Commit Messages**: Conventional Commits format

## 📱 Applications

### Web Application (Next.js)
- **Landing Page**: Public marketing and information
- **Dashboard**: Personal government budget overview
- **Budget Explorer**: Deep-dive into specific jurisdictions
- **Tools**: Calculators, comparisons, and analysis
- **Civic Hub**: Engagement tools and resources

### Mobile Application (React Native)
- **Native Performance**: Optimized for iOS and Android
- **Offline Support**: Cached budget data and visualizations
- **Push Notifications**: Budget alerts and hearing reminders
- **Location Services**: Automatic jurisdiction detection
- **Accessibility**: Full screen reader and voice control support

## 🔒 Privacy & Security

### Data Protection
- **No Personal Financial Data**: Only anonymous calculations
- **Location Privacy**: ZIP code level, no precise location
- **GDPR Compliant**: EU privacy regulation compliance
- **CCPA Compliant**: California Consumer Privacy Act compliance

### Security Measures
- **HTTPS Everywhere**: All communications encrypted
- **API Rate Limiting**: Prevent abuse and ensure availability
- **Input Validation**: Comprehensive data sanitization
- **Regular Audits**: Security vulnerability assessments

## 📈 Roadmap

### Q1 2024
- [ ] Complete federal budget integration
- [ ] Launch MVP web application
- [ ] Beta mobile application

### Q2 2024
- [ ] All 50 states data integration
- [ ] Advanced visualization features
- [ ] Civic engagement tools

### Q3 2024
- [ ] Major counties and cities
- [ ] Real-time data feeds
- [ ] API for third-party developers

### Q4 2024
- [ ] Full township coverage
- [ ] Machine learning insights
- [ ] International expansion planning

## 📞 Support

- **Documentation**: https://docs.unionapp.gov
- **Issues**: GitHub Issues
- **Email**: support@unionapp.gov
- **Community**: Discord server

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Government Data Providers**: Federal, state, and local agencies
- **Open Source Community**: Amazing libraries and tools
- **Civic Technology Movement**: Inspiration and collaboration
- **Beta Testers**: Early feedback and bug reports

---

**Made with ❤️ for transparent democracy and informed citizenship.**