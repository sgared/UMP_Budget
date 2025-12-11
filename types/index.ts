/**
 * Main types export file
 * Central export point for all types in the government budget transparency platform
 * 
 * This file provides easy access to all type definitions across the application,
 * organized by category for better developer experience and maintainability.
 * 
 * Usage:
 * import { Budget, User, ButtonProps } from '@/types';
 * import type { GovernmentEntity, TransactionSummary } from '@/types';
 */

// Entity types - Domain models and business logic types
export * from './entities';

// API types - Request/response structures and API-related types
export * from './api';

// UI types - Component props, form schemas, and UI-related types
export * from './ui';

// Utility types - Common helpers and utility types
export * from './utils';

/**
 * Re-export commonly used types for convenience
 */
export type {
  // Core entities
  Budget,
  Transaction,
  FinancialFlow,
  GovernmentEntity,
  User,
  
  // Common enums and union types
  GovernmentType,
  UserRole,
  BudgetStatus,
  TransactionStatus,
  FlowStatus,
  
  // API types
  BaseResponse,
  PaginatedResponse,
  ErrorResponse,
  
  // UI component types
  ButtonProps,
  InputProps,
  TableProps,
  FormProps,
  
  // Chart types
  ChartData,
  BarChartProps,
  LineChartProps,
  
  // Utility types
  Dictionary,
  Nullable,
  Optional,
  Result,
  
  // ID types
  EntityId,
  UserId,
  BudgetId,
  TransactionId,
  FlowId
} from './entities';

export type {
  // Additional API exports
  AuthResponse,
  BudgetSearchRequest,
  TransactionSearchRequest,
  FlowSearchRequest
} from './api';

export type {
  // Additional UI exports  
  BaseComponentProps,
  LoadingProps,
  ErrorProps,
  FormState,
  ValidationRule
} from './ui';

export type {
  // Additional utility exports
  EventHandler,
  Callback,
  Predicate,
  DateRange,
  CurrencyFormatOptions
} from './utils';

/**
 * Type guards and utility functions (to be implemented elsewhere)
 * These would typically be in separate utility files but are listed here
 * for documentation purposes
 */
export interface TypeGuards {
  isBudget: (obj: any) => obj is Budget;
  isTransaction: (obj: any) => obj is Transaction;
  isUser: (obj: any) => obj is User;
  isGovernmentEntity: (obj: any) => obj is GovernmentEntity;
}

/**
 * Constants for type validation and defaults
 */
export const TYPE_CONSTANTS = {
  // Government entity types
  GOVERNMENT_TYPES: ['federal', 'state', 'county', 'city', 'township'] as const,
  
  // User roles
  USER_ROLES: ['super_admin', 'admin', 'entity_admin', 'analyst', 'viewer', 'public'] as const,
  
  // Budget statuses
  BUDGET_STATUSES: ['draft', 'proposed', 'under_review', 'public_comment', 'adopted', 'active', 'closed', 'archived'] as const,
  
  // Transaction statuses
  TRANSACTION_STATUSES: ['pending', 'authorized', 'processing', 'completed', 'failed', 'cancelled', 'reversed'] as const,
  
  // Default pagination
  DEFAULT_PAGE_SIZE: 25,
  MAX_PAGE_SIZE: 1000,
  
  // Date formats
  DATE_FORMATS: {
    ISO: 'YYYY-MM-DD',
    US: 'MM/DD/YYYY',
    EU: 'DD/MM/YYYY'
  } as const,
  
  // Currency formats
  CURRENCY_CODES: ['USD', 'EUR', 'GBP', 'JPY', 'CAD'] as const
} as const;

/**
 * Type aliases for commonly used complex types
 */
export type GovernmentEntityUnion = FederalEntity | StateEntity | CountyEntity | CityEntity | TownshipEntity;
export type BudgetWithRelations = Budget & { entity: GovernmentEntity; department?: Department };
export type TransactionWithRelations = Transaction & { entity: GovernmentEntity; budget?: Budget };
export type UserWithPermissions = User & { effectivePermissions: Permission[] };

/**
 * Branded types for additional type safety
 */
export type BrandedTypes = {
  EntityId: Brand<string, 'EntityId'>;
  UserId: Brand<string, 'UserId'>;
  BudgetId: Brand<string, 'BudgetId'>;
  TransactionId: Brand<string, 'TransactionId'>;
  FlowId: Brand<string, 'FlowId'>;
  CurrencyAmount: Brand<number, 'CurrencyAmount'>;
  Percentage: Brand<number, 'Percentage'>;
  FiscalYear: Brand<number, 'FiscalYear'>;
};

/**
 * Conditional types for advanced type operations
 */
export type EntityByType<T extends GovernmentType> = 
  T extends 'federal' ? FederalEntity :
  T extends 'state' ? StateEntity :
  T extends 'county' ? CountyEntity :
  T extends 'city' ? CityEntity :
  T extends 'township' ? TownshipEntity :
  never;

export type ResponseByEntity<T> = 
  T extends Budget ? BudgetResponse :
  T extends Transaction ? TransactionResponse :
  T extends FinancialFlow ? FlowResponse :
  T extends User ? UserResponse :
  T extends GovernmentEntity ? EntityResponse :
  BaseResponse<T>;

/**
 * Form schema types for common entities
 */
export type BudgetFormSchema = FormSchema;
export type TransactionFormSchema = FormSchema;
export type UserFormSchema = FormSchema;
export type EntityFormSchema = FormSchema;

/**
 * Search and filter types for common entities
 */
export type BudgetSearchFilters = BudgetFilters;
export type TransactionSearchFilters = FilterConfig<Transaction>[];
export type UserSearchFilters = FilterConfig<User>[];

/**
 * Analytics and reporting types
 */
export type EntityAnalytics = BudgetAnalytics | TransactionAnalytics | FlowAnalytics;
export type EntitySummary = BudgetSummary | TransactionSummary | FlowSummary;

/**
 * Version info for type definitions
 */
export const TYPES_VERSION = '1.0.0';
export const LAST_UPDATED = '2024-12-09';