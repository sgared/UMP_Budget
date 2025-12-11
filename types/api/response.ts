/**
 * API response types for all endpoints in the government budget transparency platform
 * Includes response data structures, metadata, and success/error responses
 */

import { 
  Budget, 
  Transaction, 
  FinancialFlow, 
  User, 
  GovernmentEntity,
  Department,
  RevenueCollection
} from '../entities';

/**
 * Base API response structure
 */
export interface BaseResponse<T = any> {
  /** Response success status */
  success: boolean;
  /** Response data */
  data?: T;
  /** Error information */
  error?: ErrorResponse;
  /** Response metadata */
  meta?: ResponseMetadata;
  /** Response timestamp */
  timestamp: Date;
  /** Request ID for tracking */
  requestId?: string;
}

/**
 * Response metadata
 */
export interface ResponseMetadata {
  /** Response version */
  version: string;
  /** Processing time in milliseconds */
  processingTime: number;
  /** Server instance */
  server?: string;
  /** Cache information */
  cache?: CacheInfo;
  /** Rate limiting information */
  rateLimit?: RateLimitInfo;
}

/**
 * Cache information
 */
export interface CacheInfo {
  /** Cache hit/miss status */
  status: 'hit' | 'miss' | 'refresh';
  /** Cache expiration time */
  expiresAt?: Date;
  /** Cache key */
  key?: string;
}

/**
 * Rate limiting information
 */
export interface RateLimitInfo {
  /** Requests remaining in current window */
  remaining: number;
  /** Total requests allowed per window */
  limit: number;
  /** Time when rate limit resets */
  resetAt: Date;
  /** Retry after seconds (if rate limited) */
  retryAfter?: number;
}

/**
 * Paginated response wrapper
 */
export interface PaginatedResponse<T> extends BaseResponse<T[]> {
  /** Pagination information */
  pagination: PaginationInfo;
}

/**
 * Pagination information
 */
export interface PaginationInfo {
  /** Current page number */
  page: number;
  /** Items per page */
  limit: number;
  /** Total number of items */
  total: number;
  /** Total number of pages */
  totalPages: number;
  /** Has next page */
  hasNext: boolean;
  /** Has previous page */
  hasPrev: boolean;
  /** Next page URL */
  nextPage?: string;
  /** Previous page URL */
  prevPage?: string;
}

/**
 * Authentication response
 */
export interface AuthResponse extends BaseResponse<AuthData> {}

/**
 * Authentication data
 */
export interface AuthData {
  /** Access token */
  accessToken: string;
  /** Refresh token */
  refreshToken?: string;
  /** Token type */
  tokenType: string;
  /** Token expiration time */
  expiresIn: number;
  /** Token expiration date */
  expiresAt: Date;
  /** User information */
  user: User;
  /** Session information */
  session: SessionInfo;
}

/**
 * Session information
 */
export interface SessionInfo {
  /** Session ID */
  id: string;
  /** Session start time */
  startedAt: Date;
  /** Session last activity */
  lastActivity: Date;
  /** IP address */
  ipAddress: string;
  /** User agent */
  userAgent: string;
  /** Session expires at */
  expiresAt: Date;
}

/**
 * User profile response
 */
export interface UserResponse extends BaseResponse<User> {}

/**
 * User list response
 */
export interface UserListResponse extends PaginatedResponse<User> {}

/**
 * Budget response
 */
export interface BudgetResponse extends BaseResponse<Budget> {}

/**
 * Budget list response
 */
export interface BudgetListResponse extends PaginatedResponse<Budget> {}

/**
 * Budget summary data
 */
export interface BudgetSummary {
  /** Total budgets */
  totalBudgets: number;
  /** Total amount across all budgets */
  totalAmount: number;
  /** Budget by entity type */
  byEntityType: EntityTypeSummary[];
  /** Budget by fiscal year */
  byFiscalYear: FiscalYearSummary[];
  /** Budget by status */
  byStatus: StatusSummary[];
}

/**
 * Entity type summary
 */
export interface EntityTypeSummary {
  /** Entity type */
  entityType: string;
  /** Count */
  count: number;
  /** Total amount */
  totalAmount: number;
  /** Percentage of total */
  percentage: number;
}

/**
 * Fiscal year summary
 */
export interface FiscalYearSummary {
  /** Fiscal year */
  fiscalYear: number;
  /** Budget count */
  count: number;
  /** Total amount */
  totalAmount: number;
  /** Year-over-year change */
  yearOverYearChange?: number;
}

/**
 * Status summary
 */
export interface StatusSummary {
  /** Status */
  status: string;
  /** Count */
  count: number;
  /** Total amount */
  totalAmount: number;
}

/**
 * Budget summary response
 */
export interface BudgetSummaryResponse extends BaseResponse<BudgetSummary> {}

/**
 * Transaction response
 */
export interface TransactionResponse extends BaseResponse<Transaction> {}

/**
 * Transaction list response
 */
export interface TransactionListResponse extends PaginatedResponse<Transaction> {}

/**
 * Transaction summary
 */
export interface TransactionSummary {
  /** Total transactions */
  totalTransactions: number;
  /** Total amount */
  totalAmount: number;
  /** Average transaction amount */
  averageAmount: number;
  /** Transactions by type */
  byType: TransactionTypeSummary[];
  /** Transactions by month */
  byMonth: MonthlyTransactionSummary[];
  /** Top vendors */
  topVendors: VendorSummary[];
}

/**
 * Transaction type summary
 */
export interface TransactionTypeSummary {
  /** Transaction type */
  type: string;
  /** Count */
  count: number;
  /** Total amount */
  totalAmount: number;
  /** Average amount */
  averageAmount: number;
}

/**
 * Monthly transaction summary
 */
export interface MonthlyTransactionSummary {
  /** Month */
  month: string;
  /** Year */
  year: number;
  /** Transaction count */
  count: number;
  /** Total amount */
  totalAmount: number;
}

/**
 * Vendor summary
 */
export interface VendorSummary {
  /** Vendor ID */
  vendorId: string;
  /** Vendor name */
  vendorName: string;
  /** Transaction count */
  transactionCount: number;
  /** Total amount */
  totalAmount: number;
}

/**
 * Transaction summary response
 */
export interface TransactionSummaryResponse extends BaseResponse<TransactionSummary> {}

/**
 * Flow response
 */
export interface FlowResponse extends BaseResponse<FinancialFlow> {}

/**
 * Flow list response
 */
export interface FlowListResponse extends PaginatedResponse<FinancialFlow> {}

/**
 * Flow summary
 */
export interface FlowSummary {
  /** Total flows */
  totalFlows: number;
  /** Total amount */
  totalAmount: number;
  /** Flows by type */
  byType: FlowTypeSummary[];
  /** Major flow paths */
  majorPaths: FlowPathSummary[];
  /** Flow trends */
  trends: FlowTrendSummary[];
}

/**
 * Flow type summary
 */
export interface FlowTypeSummary {
  /** Flow type */
  flowType: string;
  /** Count */
  count: number;
  /** Total amount */
  totalAmount: number;
  /** Average amount */
  averageAmount: number;
}

/**
 * Flow path summary
 */
export interface FlowPathSummary {
  /** Source entity */
  sourceEntity: string;
  /** Destination entity */
  destinationEntity: string;
  /** Flow count */
  flowCount: number;
  /** Total amount */
  totalAmount: number;
}

/**
 * Flow trend summary
 */
export interface FlowTrendSummary {
  /** Period */
  period: string;
  /** Flow count */
  count: number;
  /** Total amount */
  totalAmount: number;
  /** Trend direction */
  trend: 'up' | 'down' | 'stable';
}

/**
 * Flow summary response
 */
export interface FlowSummaryResponse extends BaseResponse<FlowSummary> {}

/**
 * Entity response
 */
export interface EntityResponse extends BaseResponse<GovernmentEntity> {}

/**
 * Entity list response
 */
export interface EntityListResponse extends PaginatedResponse<GovernmentEntity> {}

/**
 * Department response
 */
export interface DepartmentResponse extends BaseResponse<Department> {}

/**
 * Department list response
 */
export interface DepartmentListResponse extends PaginatedResponse<Department> {}

/**
 * Report response
 */
export interface ReportResponse extends BaseResponse<ReportData> {}

/**
 * Report data
 */
export interface ReportData {
  /** Report ID */
  id: string;
  /** Report name */
  name: string;
  /** Report type */
  type: string;
  /** Generation date */
  generatedAt: Date;
  /** Report status */
  status: ReportStatus;
  /** File URL */
  fileUrl?: string;
  /** Report parameters used */
  parameters: Record<string, any>;
  /** File size */
  fileSize?: number;
  /** Download count */
  downloadCount?: number;
}

/**
 * Analytics response
 */
export interface AnalyticsResponse extends BaseResponse<AnalyticsData> {}

/**
 * Analytics data
 */
export interface AnalyticsData {
  /** Budget analytics */
  budget?: BudgetAnalytics;
  /** Transaction analytics */
  transaction?: TransactionAnalytics;
  /** Flow analytics */
  flow?: FlowAnalytics;
  /** Comparative analytics */
  comparative?: ComparativeAnalytics;
}

/**
 * Budget analytics
 */
export interface BudgetAnalytics {
  /** Variance analysis */
  variance: VarianceAnalysis[];
  /** Trend analysis */
  trends: TrendAnalysis[];
  /** Category breakdown */
  categoryBreakdown: CategoryBreakdown[];
}

/**
 * Variance analysis
 */
export interface VarianceAnalysis {
  /** Category */
  category: string;
  /** Budgeted amount */
  budgeted: number;
  /** Actual amount */
  actual: number;
  /** Variance amount */
  variance: number;
  /** Variance percentage */
  variancePercentage: number;
}

/**
 * Trend analysis
 */
export interface TrendAnalysis {
  /** Period */
  period: string;
  /** Value */
  value: number;
  /** Previous value */
  previousValue?: number;
  /** Change amount */
  change?: number;
  /** Change percentage */
  changePercentage?: number;
}

/**
 * Category breakdown
 */
export interface CategoryBreakdown {
  /** Category name */
  category: string;
  /** Amount */
  amount: number;
  /** Percentage of total */
  percentage: number;
  /** Subcategories */
  subcategories?: CategoryBreakdown[];
}

/**
 * Transaction analytics
 */
export interface TransactionAnalytics {
  /** Volume trends */
  volumeTrends: TrendAnalysis[];
  /** Amount trends */
  amountTrends: TrendAnalysis[];
  /** Vendor analysis */
  vendorAnalysis: VendorAnalysis[];
}

/**
 * Vendor analysis
 */
export interface VendorAnalysis {
  /** Vendor name */
  vendorName: string;
  /** Transaction count */
  transactionCount: number;
  /** Total amount */
  totalAmount: number;
  /** Average amount */
  averageAmount: number;
  /** Growth rate */
  growthRate?: number;
}

/**
 * Flow analytics
 */
export interface FlowAnalytics {
  /** Flow patterns */
  patterns: FlowPattern[];
  /** Dependency analysis */
  dependencies: DependencyAnalysis[];
  /** Impact analysis */
  impacts: ImpactAnalysis[];
}

/**
 * Flow pattern
 */
export interface FlowPattern {
  /** Pattern name */
  pattern: string;
  /** Frequency */
  frequency: number;
  /** Average amount */
  averageAmount: number;
  /** Entities involved */
  entities: string[];
}

/**
 * Dependency analysis
 */
export interface DependencyAnalysis {
  /** Entity */
  entity: string;
  /** Dependencies */
  dependencies: string[];
  /** Dependency strength */
  strength: number;
  /** Risk level */
  riskLevel: 'low' | 'medium' | 'high';
}

/**
 * Impact analysis
 */
export interface ImpactAnalysis {
  /** Change description */
  change: string;
  /** Affected entities */
  affectedEntities: string[];
  /** Impact amount */
  impactAmount: number;
  /** Impact type */
  impactType: 'positive' | 'negative' | 'neutral';
}

/**
 * Comparative analytics
 */
export interface ComparativeAnalytics {
  /** Peer comparisons */
  peerComparisons: PeerComparison[];
  /** Historical comparisons */
  historicalComparisons: HistoricalComparison[];
  /** Benchmarks */
  benchmarks: Benchmark[];
}

/**
 * Peer comparison
 */
export interface PeerComparison {
  /** Peer entity */
  peerEntity: string;
  /** Metric */
  metric: string;
  /** Current value */
  currentValue: number;
  /** Peer value */
  peerValue: number;
  /** Difference */
  difference: number;
  /** Ranking */
  ranking?: number;
}

/**
 * Historical comparison
 */
export interface HistoricalComparison {
  /** Metric */
  metric: string;
  /** Current period */
  currentPeriod: string;
  /** Comparison period */
  comparisonPeriod: string;
  /** Current value */
  currentValue: number;
  /** Historical value */
  historicalValue: number;
  /** Change */
  change: number;
}

/**
 * Benchmark
 */
export interface Benchmark {
  /** Benchmark name */
  name: string;
  /** Benchmark value */
  value: number;
  /** Current value */
  currentValue: number;
  /** Performance */
  performance: 'above' | 'at' | 'below';
  /** Gap */
  gap: number;
}

/**
 * File upload response
 */
export interface FileUploadResponse extends BaseResponse<FileUploadData> {}

/**
 * File upload data
 */
export interface FileUploadData {
  /** File ID */
  fileId: string;
  /** Original filename */
  originalName: string;
  /** Stored filename */
  storedName: string;
  /** File size */
  size: number;
  /** MIME type */
  mimeType: string;
  /** Upload URL */
  url: string;
  /** Upload date */
  uploadedAt: Date;
  /** Virus scan status */
  virusScanStatus: 'pending' | 'clean' | 'infected';
}

/**
 * Bulk operation response
 */
export interface BulkOperationResponse<T> extends BaseResponse<BulkOperationResult<T>> {}

/**
 * Bulk operation result
 */
export interface BulkOperationResult<T> {
  /** Total items processed */
  total: number;
  /** Successful operations */
  successful: number;
  /** Failed operations */
  failed: number;
  /** Processing time */
  processingTime: number;
  /** Successful results */
  results: T[];
  /** Error details */
  errors: BulkError[];
}

/**
 * Bulk operation error
 */
export interface BulkError {
  /** Item index */
  index: number;
  /** Error code */
  code: string;
  /** Error message */
  message: string;
  /** Field errors */
  fieldErrors?: FieldError[];
}

/**
 * Field error
 */
export interface FieldError {
  /** Field name */
  field: string;
  /** Error message */
  message: string;
  /** Error code */
  code?: string;
}

/**
 * Health check response
 */
export interface HealthCheckResponse extends BaseResponse<HealthCheckData> {}

/**
 * Health check data
 */
export interface HealthCheckData {
  /** Service status */
  status: 'healthy' | 'degraded' | 'unhealthy';
  /** Service version */
  version: string;
  /** Uptime in seconds */
  uptime: number;
  /** Component health */
  components: ComponentHealth[];
  /** Response time */
  responseTime: number;
}

/**
 * Component health
 */
export interface ComponentHealth {
  /** Component name */
  name: string;
  /** Component status */
  status: 'healthy' | 'degraded' | 'unhealthy';
  /** Response time */
  responseTime?: number;
  /** Error message */
  error?: string;
}

/**
 * Report status
 */
export type ReportStatus = 'generating' | 'completed' | 'failed' | 'cancelled';