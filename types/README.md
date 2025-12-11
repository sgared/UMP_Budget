# Types Directory

This directory contains comprehensive TypeScript type definitions for the government budget transparency platform. The types are organized into logical categories to maintain clarity and ease of use.

## Directory Structure

```
types/
├── index.ts                 # Main export file for all types
├── README.md               # This documentation file
├── entities/               # Domain entity types
│   ├── index.ts           # Entity types exports
│   ├── government.ts      # Government entity types
│   ├── budget.ts          # Budget and financial data types
│   ├── flow.ts            # Financial flow types
│   ├── transaction.ts     # Transaction and revenue types
│   └── user.ts            # User and authentication types
├── api/                   # API-related types
│   ├── index.ts           # API types exports
│   ├── request.ts         # Request types and parameters
│   ├── response.ts        # Response types and data structures
│   ├── error.ts           # Error types and error handling
│   └── pagination.ts      # Pagination and filtering types
├── ui/                    # UI component types
│   ├── index.ts           # UI types exports
│   ├── component.ts       # React component props and types
│   ├── chart.ts           # Chart and visualization types
│   └── form.ts            # Form types and validation
└── utils/                 # Utility and helper types
    ├── index.ts           # Utility types exports
    ├── common.ts          # Common utility types
    └── helpers.ts         # Helper types and utilities
```

## Usage

### Basic Usage

```typescript
import { Budget, User, GovernmentEntity } from '@/types';
import type { BudgetSearchRequest, TableProps } from '@/types';
```

### Entity Types

```typescript
import { 
  Budget, 
  Transaction, 
  FinancialFlow, 
  GovernmentEntity,
  User 
} from '@/types/entities';

// Create a budget instance
const budget: Budget = {
  id: 'budget-123',
  entityId: 'city-456',
  entityType: 'city',
  fiscalYear: 2024,
  type: 'adopted',
  status: 'active',
  totalAmount: 1000000,
  // ... other properties
};
```

### API Types

```typescript
import { 
  BudgetSearchRequest, 
  BudgetResponse, 
  ErrorResponse 
} from '@/types/api';

// API request
const searchRequest: BudgetSearchRequest = {
  entityIds: ['city-123'],
  fiscalYears: [2024],
  filters: {
    minAmount: 100000,
    categories: ['personnel', 'infrastructure']
  },
  pagination: { page: 1, limit: 25 }
};

// Handle API response
const handleResponse = (response: BudgetResponse) => {
  if (response.success && response.data) {
    console.log('Budget:', response.data);
  } else if (response.error) {
    console.error('Error:', response.error.message);
  }
};
```

### UI Component Types

```typescript
import { ButtonProps, TableProps, FormProps } from '@/types/ui';

const MyButton: React.FC<ButtonProps> = (props) => {
  return <button {...props}>{props.children}</button>;
};

const BudgetTable: React.FC<TableProps<Budget>> = ({ 
  columns, 
  data, 
  onRowClick 
}) => {
  // Table implementation
};
```

### Form Types

```typescript
import { FormSchema, FormField } from '@/types/ui';

const budgetFormSchema: FormSchema = {
  fields: {
    entityId: {
      type: 'select',
      label: 'Government Entity',
      required: true,
      options: [] // populated dynamically
    },
    fiscalYear: {
      type: 'number',
      label: 'Fiscal Year',
      required: true,
      validation: [
        { type: 'min', value: 2020, message: 'Year must be 2020 or later' }
      ]
    },
    totalAmount: {
      type: 'number',
      label: 'Total Amount',
      required: true,
      validation: [
        { type: 'min', value: 0, message: 'Amount must be positive' }
      ]
    }
  },
  validation: {
    fields: {
      totalAmount: [
        { type: 'required', message: 'Total amount is required' },
        { type: 'min', value: 1, message: 'Amount must be greater than 0' }
      ]
    }
  }
};
```

## Type Categories

### 1. Entity Types (`entities/`)

Domain-specific types representing the core business entities:

- **Government Entities**: Federal, state, county, city, township
- **Budget Data**: Budgets, revenues, expenditures, line items
- **Financial Flows**: Inter-governmental transfers, grants, funding streams
- **Transactions**: Individual financial transactions, payments, collections
- **Users**: User accounts, permissions, preferences, authentication

### 2. API Types (`api/`)

Types for API communication:

- **Requests**: Search parameters, filters, creation/update payloads
- **Responses**: Data structures, pagination, metadata
- **Errors**: Error codes, validation errors, system errors
- **Pagination**: Offset and cursor-based pagination, filtering, sorting

### 3. UI Types (`ui/`)

React component and UI-related types:

- **Components**: Props for buttons, inputs, tables, modals, etc.
- **Charts**: Configuration for various chart types and visualizations
- **Forms**: Schema-driven form definitions, validation rules
- **Layouts**: Layout components and responsive design types

### 4. Utility Types (`utils/`)

Common utility types and helpers:

- **Common**: Generic utility types (Partial, Pick, Omit, etc.)
- **Helpers**: Date handling, string manipulation, validation utilities
- **Branded Types**: Type-safe IDs and domain-specific types

## Best Practices

### 1. Type Safety

All types include comprehensive JSDoc comments explaining their usage:

```typescript
/**
 * Government entity information for budget tracking
 * @example
 * const entity: GovernmentEntity = {
 *   id: 'city-123',
 *   name: 'Springfield',
 *   type: 'city',
 *   // ... other properties
 * };
 */
export interface GovernmentEntity {
  /** Unique identifier for the entity */
  id: string;
  // ...
}
```

### 2. Branded Types

Use branded types for type-safe IDs:

```typescript
export type BudgetId = Brand<string, 'BudgetId'>;
export type UserId = Brand<string, 'UserId'>;

// This prevents accidentally using a UserId where a BudgetId is expected
const budgetId: BudgetId = 'budget-123' as BudgetId;
const userId: UserId = 'user-456' as UserId;

// This would cause a type error:
// const wrongId: BudgetId = userId; // Error!
```

### 3. Conditional Types

Use conditional types for flexible API responses:

```typescript
export type ResponseByEntity<T> = 
  T extends Budget ? BudgetResponse :
  T extends Transaction ? TransactionResponse :
  T extends User ? UserResponse :
  BaseResponse<T>;
```

### 4. Strict Unions

Use discriminated unions for type safety:

```typescript
export type GovernmentEntity = 
  | FederalEntity 
  | StateEntity 
  | CountyEntity 
  | CityEntity 
  | TownshipEntity;

// Each entity type has a 'type' discriminator for type narrowing
if (entity.type === 'city') {
  // entity is now narrowed to CityEntity
  console.log(entity.mayor); // Safe access to city-specific properties
}
```

## Error Handling

The error types provide comprehensive error handling:

```typescript
import { ErrorResponse, ErrorCodes } from '@/types/api';

const handleError = (error: ErrorResponse) => {
  switch (error.code) {
    case ErrorCodes.INVALID_CREDENTIALS:
      // Handle authentication error
      break;
    case ErrorCodes.BUDGET_EXCEEDED:
      // Handle business rule error
      break;
    default:
      // Handle generic error
      break;
  }
};
```

## Form Validation

Schema-driven form validation with comprehensive type safety:

```typescript
import { FormSchema, FieldValidationRule } from '@/types/ui';

const emailValidation: FieldValidationRule = {
  type: 'email',
  message: 'Please enter a valid email address'
};

const customValidation: FieldValidationRule = {
  type: 'custom',
  validator: (value, field, values) => {
    return value.length >= 8 || 'Password must be at least 8 characters';
  }
};
```

## Chart and Visualization Types

Comprehensive chart configuration types:

```typescript
import { BarChartProps, ChartData } from '@/types/ui';

const budgetChart: BarChartProps = {
  data: {
    labels: ['Revenue', 'Expenditure'],
    datasets: [{
      label: 'Budget 2024',
      data: [1000000, 950000],
      backgroundColor: ['#4CAF50', '#F44336']
    }]
  },
  orientation: 'vertical',
  stacked: false,
  animation: {
    duration: 1000,
    easing: 'easeInOutQuart'
  }
};
```

## Extending Types

When adding new features, follow these patterns:

### 1. Add Entity Types

```typescript
// Add to entities/new-entity.ts
export interface NewEntity {
  id: string;
  name: string;
  // ... other properties
}

// Export from entities/index.ts
export type { NewEntity } from './new-entity';
```

### 2. Add API Types

```typescript
// Add request types
export interface CreateNewEntityRequest extends BaseRequest {
  name: string;
  // ... other properties
}

// Add response types
export interface NewEntityResponse extends BaseResponse<NewEntity> {}
```

### 3. Add UI Types

```typescript
// Add component props
export interface NewEntityTableProps extends TableProps<NewEntity> {
  onNewEntitySelect?: (entity: NewEntity) => void;
}
```

## Type Validation

Use runtime type validation with libraries like Zod:

```typescript
import { z } from 'zod';
import type { Budget } from '@/types';

const BudgetSchema = z.object({
  id: z.string(),
  entityId: z.string(),
  fiscalYear: z.number().min(2000).max(2100),
  totalAmount: z.number().positive(),
  // ... other validations
});

// Validate at runtime
const validateBudget = (data: unknown): Budget => {
  return BudgetSchema.parse(data);
};
```

## Performance Considerations

1. **Import Specific Types**: Import only what you need to reduce bundle size
2. **Use Type-Only Imports**: Use `import type` for type-only imports
3. **Lazy Loading**: Consider lazy loading large type definitions
4. **Tree Shaking**: Ensure proper tree shaking with named exports

## Contributing

When adding new types:

1. Follow existing naming conventions
2. Add comprehensive JSDoc comments
3. Include usage examples
4. Update index files to export new types
5. Add tests if applicable
6. Update this README if needed

## Version History

- **1.0.0** (2024-12-09): Initial comprehensive type definitions
  - Entity types for government transparency platform
  - API request/response types with error handling
  - UI component types with chart support
  - Form schema and validation types
  - Utility types and helpers

## Related Documentation

- [API Documentation](../docs/api.md)
- [Component Documentation](../docs/components.md)
- [Development Guide](../docs/development.md)
- [Testing Guide](../docs/testing.md)