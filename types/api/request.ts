/**
 * API request types for all endpoints in the government budget transparency platform
 * Includes request parameters, query filters, and body data structures
 */

import { GovernmentType, UserRole } from '../entities';

/**
 * Base request interface with common properties
 */
export interface BaseRequest {
  /** Request timestamp */
  timestamp?: Date;
  /** Request ID for tracking */
  requestId?: string;
  /** Client information */
  client?: ClientInfo;
}

/**
 * Client information for requests
 */
export interface ClientInfo {
  /** Application name */
  app: string;
  /** Application version */
  version: string;
  /** Platform (web, mobile, etc.) */
  platform: string;
  /** User agent */
  userAgent?: string;
}

/**
 * Authentication requests
 */
export interface LoginRequest extends BaseRequest {
  /** User email */
  email: string;
  /** User password */
  password: string;
  /** Remember me flag */
  rememberMe?: boolean;
  /** Two-factor authentication code */
  twoFactorCode?: string;
}

/**
 * User registration request
 */
export interface RegisterRequest extends BaseRequest {
  /** User email */
  email: string;
  /** User password */
  password: string;
  /** Password confirmation */
  confirmPassword: string;
  /** First name */
  firstName: string;
  /** Last name */
  lastName: string;
  /** Organization */
  organization?: string;
  /** Invitation code */
  invitationCode?: string;
}

/**
 * Password reset request
 */
export interface PasswordResetRequest extends BaseRequest {
  /** User email */
  email: string;
}

/**
 * Password change request
 */
export interface PasswordChangeRequest extends BaseRequest {
  /** Current password */
  currentPassword: string;
  /** New password */
  newPassword: string;
  /** New password confirmation */
  confirmPassword: string;
}

/**
 * Budget search request
 */
export interface BudgetSearchRequest extends BaseRequest {
  /** Entity IDs to search within */
  entityIds?: string[];
  /** Entity types to search within */
  entityTypes?: GovernmentType[];
  /** Fiscal years to include */
  fiscalYears?: number[];
  /** Budget types to include */
  budgetTypes?: string[];
  /** Text search query */
  query?: string;
  /** Search filters */
  filters?: BudgetFilters;
  /** Sorting options */
  sort?: SortOptions;
  /** Pagination */
  pagination?: PaginationRequest;
}

/**
 * Budget filters
 */
export interface BudgetFilters {
  /** Minimum budget amount */
  minAmount?: number;
  /** Maximum budget amount */
  maxAmount?: number;
  /** Department IDs */
  departmentIds?: string[];
  /** Category codes */
  categories?: string[];
  /** Date range */
  dateRange?: DateRangeFilter;
  /** Status filter */
  status?: string[];
}

/**
 * Date range filter
 */
export interface DateRangeFilter {
  /** Start date */
  startDate: Date;
  /** End date */
  endDate: Date;
}

/**
 * Budget creation request
 */
export interface CreateBudgetRequest extends BaseRequest {
  /** Entity ID */
  entityId: string;
  /** Fiscal year */
  fiscalYear: number;
  /** Budget type */
  type: string;
  /** Total amount */
  totalAmount: number;
  /** Start date */
  startDate: Date;
  /** End date */
  endDate: Date;
  /** Revenue categories */
  revenues?: RevenueCreateRequest[];
  /** Expenditure categories */
  expenditures?: ExpenditureCreateRequest[];
  /** Budget metadata */
  metadata?: BudgetMetadataRequest;
}

/**
 * Revenue creation request
 */
export interface RevenueCreateRequest {
  /** Category name */
  name: string;
  /** Category code */
  code: string;
  /** Parent category ID */
  parentId?: string;
  /** Budgeted amount */
  budgetedAmount: number;
  /** Revenue sources */
  sources?: RevenueSourceRequest[];
  /** Description */
  description?: string;
  /** Is recurring */
  isRecurring: boolean;
}

/**
 * Revenue source request
 */
export interface RevenueSourceRequest {
  /** Source name */
  name: string;
  /** Source type */
  type: string;
  /** Amount */
  amount: number;
  /** Description */
  description?: string;
}

/**
 * Expenditure creation request
 */
export interface ExpenditureCreateRequest {
  /** Category name */
  name: string;
  /** Category code */
  code: string;
  /** Parent category ID */
  parentId?: string;
  /** Budgeted amount */
  budgetedAmount: number;
  /** Department ID */
  departmentId?: string;
  /** Description */
  description?: string;
  /** Priority */
  priority: string;
  /** Line items */
  lineItems?: LineItemCreateRequest[];
}

/**
 * Line item creation request
 */
export interface LineItemCreateRequest {
  /** Item name */
  name: string;
  /** Item code */
  code: string;
  /** Budgeted amount */
  budgetedAmount: number;
  /** Item type */
  type: string;
  /** Description */
  description?: string;
  /** Vendor */
  vendor?: string;
  /** Tags */
  tags?: string[];
}

/**
 * Budget metadata request
 */
export interface BudgetMetadataRequest {
  /** Document URL */
  documentUrl?: string;
  /** Adoption date */
  adoptionDate?: Date;
  /** Public hearing date */
  publicHearingDate?: Date;
  /** Preparation method */
  preparationMethod?: string;
  /** Accounting standards */
  accountingStandards?: string[];
  /** Notes */
  notes?: string[];
}

/**
 * Transaction search request
 */
export interface TransactionSearchRequest extends BaseRequest {
  /** Entity IDs */
  entityIds?: string[];
  /** Transaction types */
  types?: string[];
  /** Date range */
  dateRange?: DateRangeFilter;
  /** Amount range */
  amountRange?: AmountRangeFilter;
  /** Vendor search */
  vendor?: string;
  /** Account filter */
  accounts?: string[];
  /** Status filter */
  status?: string[];
  /** Text search */
  query?: string;
  /** Sorting */
  sort?: SortOptions;
  /** Pagination */
  pagination?: PaginationRequest;
}

/**
 * Amount range filter
 */
export interface AmountRangeFilter {
  /** Minimum amount */
  min?: number;
  /** Maximum amount */
  max?: number;
}

/**
 * Transaction creation request
 */
export interface CreateTransactionRequest extends BaseRequest {
  /** Entity ID */
  entityId: string;
  /** Transaction type */
  type: string;
  /** Category */
  category: string;
  /** Amount */
  amount: number;
  /** Description */
  description: string;
  /** Account information */
  account: AccountRequest;
  /** Vendor information */
  vendor?: VendorRequest;
  /** Payment method */
  paymentMethod: string;
  /** Budget line item ID */
  budgetLineItemId?: string;
  /** Purchase order ID */
  purchaseOrderId?: string;
}

/**
 * Account request
 */
export interface AccountRequest {
  /** Account number */
  accountNumber: string;
  /** Account name */
  name: string;
  /** Account type */
  type: string;
  /** Fund */
  fund?: string;
}

/**
 * Vendor request
 */
export interface VendorRequest {
  /** Vendor name */
  name: string;
  /** Vendor type */
  type: string;
  /** Tax ID */
  taxId?: string;
  /** Contact information */
  contact: VendorContactRequest;
}

/**
 * Vendor contact request
 */
export interface VendorContactRequest {
  /** Contact name */
  contactName: string;
  /** Email */
  email: string;
  /** Phone */
  phone: string;
  /** Address */
  address: AddressRequest;
}

/**
 * Address request
 */
export interface AddressRequest {
  /** Street address */
  street: string;
  /** City */
  city: string;
  /** State */
  state: string;
  /** ZIP code */
  zipCode: string;
  /** Country */
  country: string;
}

/**
 * Flow search request
 */
export interface FlowSearchRequest extends BaseRequest {
  /** Source entity IDs */
  sourceEntityIds?: string[];
  /** Destination entity IDs */
  destinationEntityIds?: string[];
  /** Flow types */
  flowTypes?: string[];
  /** Date range */
  dateRange?: DateRangeFilter;
  /** Amount range */
  amountRange?: AmountRangeFilter;
  /** Programs */
  programs?: string[];
  /** Status filter */
  status?: string[];
  /** Sorting */
  sort?: SortOptions;
  /** Pagination */
  pagination?: PaginationRequest;
}

/**
 * Flow creation request
 */
export interface CreateFlowRequest extends BaseRequest {
  /** Source entity ID */
  sourceEntityId: string;
  /** Destination entity ID */
  destinationEntityId: string;
  /** Flow type */
  flowType: string;
  /** Amount */
  amount: number;
  /** Purpose */
  purpose: string;
  /** Transfer date */
  transferDate: Date;
  /** Fiscal year */
  fiscalYear: number;
  /** Program information */
  program?: ProgramInfoRequest;
  /** Conditions */
  conditions?: FlowConditionRequest[];
  /** Transfer method */
  transferMethod: string;
}

/**
 * Program information request
 */
export interface ProgramInfoRequest {
  /** Program name */
  name: string;
  /** Program code */
  code: string;
  /** Category */
  category: string;
  /** Description */
  description?: string;
}

/**
 * Flow condition request
 */
export interface FlowConditionRequest {
  /** Condition type */
  type: string;
  /** Description */
  description: string;
  /** Requirements */
  requirements?: string[];
  /** Deadline */
  deadline?: Date;
}

/**
 * User management requests
 */
export interface CreateUserRequest extends BaseRequest {
  /** Email */
  email: string;
  /** Display name */
  displayName: string;
  /** First name */
  firstName: string;
  /** Last name */
  lastName: string;
  /** Role */
  role: UserRole;
  /** Entity access */
  entityAccess?: EntityAccessRequest[];
}

/**
 * Entity access request
 */
export interface EntityAccessRequest {
  /** Entity ID */
  entityId: string;
  /** Access level */
  accessLevel: string;
  /** Specific permissions */
  permissions?: string[];
  /** Expiration date */
  expiresAt?: Date;
}

/**
 * User update request
 */
export interface UpdateUserRequest extends BaseRequest {
  /** Display name */
  displayName?: string;
  /** First name */
  firstName?: string;
  /** Last name */
  lastName?: string;
  /** Phone */
  phone?: string;
  /** Role */
  role?: UserRole;
  /** Status */
  status?: string;
  /** Entity access */
  entityAccess?: EntityAccessRequest[];
}

/**
 * Report generation request
 */
export interface GenerateReportRequest extends BaseRequest {
  /** Report type */
  type: string;
  /** Report parameters */
  parameters: ReportParameters;
  /** Output format */
  format: string;
  /** Delivery method */
  delivery?: ReportDelivery;
}

/**
 * Report parameters
 */
export interface ReportParameters {
  /** Entity IDs */
  entityIds?: string[];
  /** Date range */
  dateRange?: DateRangeFilter;
  /** Fiscal years */
  fiscalYears?: number[];
  /** Categories */
  categories?: string[];
  /** Include details */
  includeDetails?: boolean;
  /** Comparison type */
  comparisonType?: string;
}

/**
 * Report delivery options
 */
export interface ReportDelivery {
  /** Delivery method */
  method: string;
  /** Email addresses */
  emails?: string[];
  /** File location */
  location?: string;
}

/**
 * Sorting options
 */
export interface SortOptions {
  /** Field to sort by */
  field: string;
  /** Sort direction */
  direction: 'asc' | 'desc';
  /** Secondary sort */
  secondary?: {
    field: string;
    direction: 'asc' | 'desc';
  };
}

/**
 * Pagination request
 */
export interface PaginationRequest {
  /** Page number (1-based) */
  page: number;
  /** Items per page */
  limit: number;
  /** Offset (alternative to page) */
  offset?: number;
}

/**
 * Bulk operation request
 */
export interface BulkOperationRequest<T> extends BaseRequest {
  /** Operation type */
  operation: BulkOperation;
  /** Items to process */
  items: T[];
  /** Validation options */
  validation?: BulkValidationOptions;
}

/**
 * Bulk validation options
 */
export interface BulkValidationOptions {
  /** Stop on first error */
  stopOnError: boolean;
  /** Validate before processing */
  validateFirst: boolean;
  /** Return detailed errors */
  detailedErrors: boolean;
}

/**
 * File upload request
 */
export interface FileUploadRequest extends BaseRequest {
  /** File name */
  fileName: string;
  /** File size */
  fileSize: number;
  /** MIME type */
  mimeType: string;
  /** Upload type */
  uploadType: string;
  /** Associated entity */
  entityId?: string;
  /** File description */
  description?: string;
}

/**
 * Bulk operations
 */
export type BulkOperation = 'create' | 'update' | 'delete' | 'approve' | 'reject';