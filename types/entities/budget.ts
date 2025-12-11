/**
 * Budget-related type definitions for government budget transparency
 * Includes budget structures, line items, categories, and financial data
 */

import { GovernmentType } from './government';

/**
 * Base budget structure for any government entity
 */
export interface Budget {
  /** Unique identifier for the budget */
  id: string;
  /** Government entity this budget belongs to */
  entityId: string;
  /** Type of government entity */
  entityType: GovernmentType;
  /** Fiscal year this budget covers */
  fiscalYear: number;
  /** Budget type (proposed, adopted, amended, actual) */
  type: BudgetType;
  /** Budget status */
  status: BudgetStatus;
  /** Total budget amount */
  totalAmount: number;
  /** Budget period start date */
  startDate: Date;
  /** Budget period end date */
  endDate: Date;
  /** Revenue breakdown */
  revenues: RevenueCategory[];
  /** Expenditure breakdown */
  expenditures: ExpenditureCategory[];
  /** Budget metadata */
  metadata: BudgetMetadata;
  /** Timestamps */
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Revenue category within a budget
 */
export interface RevenueCategory {
  /** Unique identifier for the revenue category */
  id: string;
  /** Category name */
  name: string;
  /** Category code for identification */
  code: string;
  /** Parent category ID (for hierarchical structure) */
  parentId?: string;
  /** Total budgeted amount for this category */
  budgetedAmount: number;
  /** Actual amount received (for actual budgets) */
  actualAmount?: number;
  /** Revenue source details */
  sources: RevenueSource[];
  /** Description of the revenue category */
  description?: string;
  /** Whether this is a recurring revenue source */
  isRecurring: boolean;
}

/**
 * Individual revenue source
 */
export interface RevenueSource {
  /** Source identifier */
  id: string;
  /** Source name */
  name: string;
  /** Source type */
  type: RevenueSourceType;
  /** Amount from this source */
  amount: number;
  /** Source description */
  description?: string;
  /** External funding details if applicable */
  externalDetails?: ExternalFundingDetails;
}

/**
 * Expenditure category within a budget
 */
export interface ExpenditureCategory {
  /** Unique identifier for the expenditure category */
  id: string;
  /** Category name */
  name: string;
  /** Category code for identification */
  code: string;
  /** Parent category ID (for hierarchical structure) */
  parentId?: string;
  /** Total budgeted amount for this category */
  budgetedAmount: number;
  /** Actual amount spent (for actual budgets) */
  actualAmount?: number;
  /** Remaining amount available */
  remainingAmount?: number;
  /** Line items within this category */
  lineItems: BudgetLineItem[];
  /** Department responsible for this category */
  departmentId?: string;
  /** Description of the expenditure category */
  description?: string;
  /** Priority level */
  priority: Priority;
}

/**
 * Individual budget line item
 */
export interface BudgetLineItem {
  /** Line item identifier */
  id: string;
  /** Item name/description */
  name: string;
  /** Item code */
  code: string;
  /** Budgeted amount */
  budgetedAmount: number;
  /** Actual amount spent */
  actualAmount?: number;
  /** Percentage of category this represents */
  percentage: number;
  /** Item type */
  type: LineItemType;
  /** Detailed description */
  description?: string;
  /** Associated vendor/contractor */
  vendor?: string;
  /** Contract number if applicable */
  contractNumber?: string;
  /** Tags for categorization */
  tags?: string[];
}

/**
 * External funding details for revenue sources
 */
export interface ExternalFundingDetails {
  /** Funding source entity */
  sourceEntity: string;
  /** Grant or program name */
  programName?: string;
  /** Grant number */
  grantNumber?: string;
  /** Funding conditions or restrictions */
  conditions?: string[];
  /** Matching requirements */
  matchingRequirements?: MatchingRequirement;
}

/**
 * Matching fund requirements
 */
export interface MatchingRequirement {
  /** Required match percentage */
  percentage: number;
  /** Match amount in dollars */
  amount: number;
  /** Source of matching funds */
  matchSource: string;
}

/**
 * Budget metadata
 */
export interface BudgetMetadata {
  /** Budget document URL */
  documentUrl?: string;
  /** Adoption date */
  adoptionDate?: Date;
  /** Last amendment date */
  lastAmendmentDate?: Date;
  /** Public hearing date */
  publicHearingDate?: Date;
  /** Budget preparation method */
  preparationMethod?: string;
  /** Accounting standards used */
  accountingStandards?: string[];
  /** Auditor information */
  auditor?: string;
  /** Budget notes */
  notes?: string[];
}

/**
 * Department information for budget organization
 */
export interface Department {
  /** Department identifier */
  id: string;
  /** Department name */
  name: string;
  /** Department code */
  code: string;
  /** Government entity this department belongs to */
  entityId: string;
  /** Department head information */
  head?: DepartmentHead;
  /** Department description */
  description?: string;
  /** Department mission statement */
  mission?: string;
  /** Employee count */
  employeeCount?: number;
  /** Department website */
  website?: string;
  /** Phone contact */
  phone?: string;
  /** Office location */
  location?: string;
}

/**
 * Department head information
 */
export interface DepartmentHead {
  /** Head's name */
  name: string;
  /** Official title */
  title: string;
  /** Contact email */
  email?: string;
  /** Phone number */
  phone?: string;
  /** Start date in position */
  startDate?: Date;
}

/**
 * Budget comparison structure
 */
export interface BudgetComparison {
  /** Comparison identifier */
  id: string;
  /** Budgets being compared */
  budgets: Budget[];
  /** Comparison type */
  type: ComparisonType;
  /** Variance analysis */
  variances: BudgetVariance[];
  /** Generated date */
  generatedAt: Date;
}

/**
 * Budget variance analysis
 */
export interface BudgetVariance {
  /** Category or line item identifier */
  itemId: string;
  /** Item name */
  itemName: string;
  /** Original amount */
  originalAmount: number;
  /** Comparison amount */
  comparisonAmount: number;
  /** Variance amount */
  varianceAmount: number;
  /** Variance percentage */
  variancePercentage: number;
  /** Variance type */
  varianceType: VarianceType;
  /** Explanation for variance */
  explanation?: string;
}

/**
 * Budget types
 */
export type BudgetType = 'proposed' | 'adopted' | 'amended' | 'actual' | 'supplemental';

/**
 * Budget status
 */
export type BudgetStatus = 
  | 'draft' 
  | 'proposed' 
  | 'under_review' 
  | 'public_comment' 
  | 'adopted' 
  | 'active' 
  | 'closed' 
  | 'archived';

/**
 * Revenue source types
 */
export type RevenueSourceType = 
  | 'tax' 
  | 'fee' 
  | 'grant' 
  | 'transfer' 
  | 'bond' 
  | 'investment' 
  | 'fine' 
  | 'license' 
  | 'other';

/**
 * Line item types
 */
export type LineItemType = 
  | 'personnel' 
  | 'supplies' 
  | 'services' 
  | 'equipment' 
  | 'infrastructure' 
  | 'debt_service' 
  | 'transfer' 
  | 'contingency' 
  | 'other';

/**
 * Priority levels
 */
export type Priority = 'critical' | 'high' | 'medium' | 'low' | 'deferred';

/**
 * Budget comparison types
 */
export type ComparisonType = 
  | 'year_over_year' 
  | 'budget_vs_actual' 
  | 'entity_comparison' 
  | 'category_analysis';

/**
 * Variance types
 */
export type VarianceType = 'favorable' | 'unfavorable' | 'neutral';