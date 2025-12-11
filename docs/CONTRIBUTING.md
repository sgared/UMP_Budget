# Contributing Guidelines

Welcome to UnionApp! We're excited that you're interested in contributing to this government budget transparency platform. This guide will help you get started with contributing to the project.

## 📋 Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Setup](#development-setup)
4. [Contributing Process](#contributing-process)
5. [Coding Standards](#coding-standards)
6. [Testing Guidelines](#testing-guidelines)
7. [Documentation](#documentation)
8. [Community](#community)

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](./CODE_OF_CONDUCT.md). Please read it before contributing.

## Getting Started

### Prerequisites

- **Node.js** 18+ and **pnpm** 8+
- **Docker** and **Docker Compose**
- **Git** for version control
- **VS Code** (recommended) with our workspace settings

### First Steps

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/unionapp.git
   cd unionapp
   ```
3. **Install dependencies**:
   ```bash
   pnpm install
   ```
4. **Set up your development environment**:
   ```bash
   pnpm run setup:dev
   ```

## Development Setup

### Environment Configuration

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Configure required environment variables:
   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/unionapp"
   
   # Authentication
   JWT_SECRET="your-super-secret-jwt-key"
   NEXTAUTH_SECRET="your-nextauth-secret"
   
   # AI Services
   OPENAI_API_KEY="your-openai-api-key"
   ```

### Running the Development Environment

```bash
# Start all services
pnpm run dev

# Or start individual services
pnpm run dev:web      # Web application
pnpm run dev:mobile   # Mobile application
pnpm run dev:api      # API service
```

### Database Setup

```bash
# Start PostgreSQL with Docker
docker-compose up -d db

# Run migrations
pnpm run db:migrate

# Seed development data
pnpm run db:seed
```

## Contributing Process

### 1. Issue First

Before starting work on a feature or bug fix:
- Check existing issues to avoid duplication
- Create a new issue describing the problem or feature
- Wait for maintainer feedback before starting implementation
- Reference the issue in your pull request

### 2. Branch Naming

Create descriptive branch names:
```bash
git checkout -b feature/budget-comparison-tool
git checkout -b fix/mobile-navigation-bug
git checkout -b docs/api-authentication-guide
```

### 3. Making Changes

1. **Make small, focused commits** with clear messages
2. **Test your changes** thoroughly
3. **Update documentation** as needed
4. **Follow coding standards** (enforced by ESLint/Prettier)

### 4. Commit Messages

Follow the [Conventional Commits](https://conventionalcommits.org/) standard:

```bash
feat: add budget comparison visualization
fix: resolve mobile navigation overflow issue
docs: update API authentication guide
test: add unit tests for budget calculations
refactor: optimize database queries for better performance
```

### 5. Pull Request Process

1. **Push your changes** to your fork
2. **Create a pull request** against the main branch
3. **Fill out the PR template** completely
4. **Link related issues** using keywords (e.g., "Fixes #123")
5. **Ensure all checks pass** (tests, linting, type checking)
6. **Respond to feedback** promptly

### Pull Request Requirements

- ✅ All tests pass
- ✅ Code coverage maintained or improved
- ✅ Linting and formatting checks pass
- ✅ TypeScript type checking passes
- ✅ Documentation updated (if applicable)
- ✅ Changes tested on mobile and desktop
- ✅ Performance impact considered

## Coding Standards

### TypeScript

- **Use TypeScript** for all new code
- **Provide proper types** - avoid `any`
- **Use strict mode** settings
- **Document complex types** with JSDoc comments

```typescript
// Good
interface BudgetData {
  /** Unique identifier for the budget */
  id: string;
  /** Total revenue in USD */
  totalRevenue: number;
  /** Budget year (YYYY) */
  year: number;
}

// Avoid
const data: any = {};
```

### React/Next.js

- **Use functional components** with hooks
- **Follow the composition pattern**
- **Use TypeScript for props**
- **Implement proper error boundaries**

```tsx
// Good
interface BudgetChartProps {
  data: BudgetData[];
  onDataUpdate: (data: BudgetData[]) => void;
}

export function BudgetChart({ data, onDataUpdate }: BudgetChartProps) {
  // Component implementation
}

// Use default exports for pages only
export default function BudgetPage() {
  return <BudgetChart data={data} onDataUpdate={handleUpdate} />;
}
```

### Styling

- **Use Tailwind CSS** for styling
- **Follow the design system** defined in the project
- **Use CSS modules** for complex components when needed
- **Ensure responsive design** for all screen sizes

```tsx
// Good
<div className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-md lg:flex-row lg:gap-8">
  <h1 className="text-2xl font-bold text-gray-900">Budget Overview</h1>
</div>
```

### API Design

- **Follow RESTful conventions**
- **Use proper HTTP status codes**
- **Implement consistent error handling**
- **Provide comprehensive documentation**

```typescript
// Good
app.get('/api/budgets/:id', async (request, reply) => {
  const { id } = request.params;
  
  try {
    const budget = await getBudgetById(id);
    
    if (!budget) {
      return reply.status(404).send({
        error: 'Budget not found',
        code: 'BUDGET_NOT_FOUND'
      });
    }
    
    return reply.send({ data: budget });
  } catch (error) {
    request.log.error(error, 'Failed to fetch budget');
    return reply.status(500).send({
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});
```

## Testing Guidelines

### Testing Philosophy

- **Write tests first** when possible (TDD)
- **Focus on behavior** over implementation
- **Test the critical paths** thoroughly
- **Use descriptive test names**

### Testing Types

#### Unit Tests
```typescript
// Example: Budget calculation test
describe('calculateBudgetGrowth', () => {
  it('should calculate positive growth correctly', () => {
    const current = 1000000;
    const previous = 900000;
    
    expect(calculateBudgetGrowth(current, previous)).toBe(11.11);
  });
  
  it('should handle zero previous value', () => {
    expect(calculateBudgetGrowth(1000000, 0)).toBe(0);
  });
});
```

#### Integration Tests
```typescript
// Example: API endpoint test
describe('GET /api/budgets', () => {
  it('should return paginated budget data', async () => {
    const response = await request(app)
      .get('/api/budgets?page=1&limit=10')
      .expect(200);
      
    expect(response.body).toHaveProperty('data');
    expect(response.body.data).toHaveLength(10);
    expect(response.body).toHaveProperty('pagination');
  });
});
```

#### E2E Tests
```typescript
// Example: Budget visualization test
test('should display budget chart correctly', async ({ page }) => {
  await page.goto('/budgets/city-of-indianapolis');
  
  await expect(page.locator('[data-testid="budget-chart"]')).toBeVisible();
  await expect(page.locator('.chart-revenue')).toContainText('$1.5B');
});
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run specific test types
pnpm test:unit
pnpm test:integration
pnpm test:e2e

# Run tests in watch mode
pnpm test:watch

# Generate coverage report
pnpm test:coverage
```

## Documentation

### Documentation Style

- **Use clear, concise language**
- **Provide examples** for complex concepts
- **Include code samples** when appropriate
- **Update documentation** with code changes

### Types of Documentation

1. **API Documentation**: Automatic generation via OpenAPI/Swagger
2. **Code Documentation**: JSDoc comments for functions and classes
3. **User Guides**: Step-by-step instructions for users
4. **Developer Guides**: Setup and contribution instructions

### Writing Guidelines

- Use present tense ("Returns the budget data")
- Use active voice ("The system processes the data")
- Be specific and avoid ambiguity
- Include error scenarios and edge cases

## Community

### Getting Help

- **GitHub Discussions**: General questions and feature discussions
- **GitHub Issues**: Bug reports and feature requests
- **Discord**: Real-time chat with the community
- **Code Reviews**: Learn from feedback on pull requests

### Recognition

Contributors will be recognized in:
- `CONTRIBUTORS.md` file
- GitHub contributors graph
- Release notes for significant contributions
- Annual contributor highlights

### Mentorship

We offer mentorship for new contributors:
- Pair programming sessions
- Code review guidance
- Architecture discussions
- Career development advice

## Additional Resources

- [Project Roadmap](./ROADMAP.md)
- [API Documentation](./api/endpoints.md)
- [Deployment Guide](./guides/deployment.md)
- [Troubleshooting](./guides/troubleshooting.md)

## Questions?

If you have any questions about contributing:
1. Check this guide and other documentation
2. Search existing GitHub issues and discussions
3. Join our Discord community
4. Create a new discussion or issue

Thank you for contributing to UnionApp! 🎉