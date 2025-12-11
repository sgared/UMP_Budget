/**
 * Error types and structures for API error handling
 * Includes error codes, error responses, and validation errors
 */

/**
 * Base error response structure
 */
export interface ErrorResponse {
  /** Error code */
  code: string;
  /** Error message */
  message: string;
  /** Error type */
  type: ErrorType;
  /** HTTP status code */
  statusCode: number;
  /** Additional error details */
  details?: ErrorDetails;
  /** Timestamp when error occurred */
  timestamp: Date;
  /** Request path that caused the error */
  path?: string;
  /** Request method that caused the error */
  method?: string;
  /** Correlation ID for tracking */
  correlationId?: string;
}

/**
 * Error details
 */
export interface ErrorDetails {
  /** Field-specific errors */
  fieldErrors?: FieldError[];
  /** Validation errors */
  validationErrors?: ValidationError[];
  /** Stack trace (development only) */
  stackTrace?: string;
  /** Inner exception */
  innerException?: string;
  /** Additional context */
  context?: Record<string, any>;
  /** Suggestions for resolution */
  suggestions?: string[];
}

/**
 * Field error for form validation
 */
export interface FieldError {
  /** Field name */
  field: string;
  /** Error message */
  message: string;
  /** Error code */
  code: string;
  /** Rejected value */
  rejectedValue?: any;
  /** Valid values (for enum fields) */
  validValues?: string[];
}

/**
 * Validation error
 */
export interface ValidationError {
  /** Validation rule that failed */
  rule: string;
  /** Property that failed validation */
  property: string;
  /** Error message */
  message: string;
  /** Attempted value */
  value?: any;
  /** Validation constraints */
  constraints?: Record<string, any>;
}

/**
 * Authentication error
 */
export interface AuthenticationError extends ErrorResponse {
  type: 'AUTHENTICATION_ERROR';
  /** Authentication challenge type */
  challenge?: AuthChallenge;
  /** Time until next attempt allowed */
  retryAfter?: number;
  /** Number of failed attempts */
  failedAttempts?: number;
}

/**
 * Authorization error
 */
export interface AuthorizationError extends ErrorResponse {
  type: 'AUTHORIZATION_ERROR';
  /** Required permissions */
  requiredPermissions?: string[];
  /** Required role */
  requiredRole?: string;
  /** Required access level */
  requiredAccessLevel?: string;
}

/**
 * Validation error response
 */
export interface ValidationErrorResponse extends ErrorResponse {
  type: 'VALIDATION_ERROR';
  /** Field validation errors */
  fieldErrors: FieldError[];
  /** Global validation errors */
  globalErrors?: ValidationError[];
}

/**
 * Business rule error
 */
export interface BusinessRuleError extends ErrorResponse {
  type: 'BUSINESS_RULE_ERROR';
  /** Business rule that was violated */
  rule: string;
  /** Rule category */
  category: BusinessRuleCategory;
  /** Severity level */
  severity: ErrorSeverity;
}

/**
 * Rate limit error
 */
export interface RateLimitError extends ErrorResponse {
  type: 'RATE_LIMIT_ERROR';
  /** Rate limit type */
  limitType: RateLimitType;
  /** Limit value */
  limit: number;
  /** Window duration in seconds */
  windowDuration: number;
  /** Time until reset */
  resetTime: Date;
  /** Retry after seconds */
  retryAfter: number;
}

/**
 * Resource not found error
 */
export interface NotFoundError extends ErrorResponse {
  type: 'NOT_FOUND_ERROR';
  /** Resource type */
  resourceType: string;
  /** Resource identifier */
  resourceId: string;
  /** Suggested alternatives */
  alternatives?: ResourceAlternative[];
}

/**
 * Resource alternative suggestion
 */
export interface ResourceAlternative {
  /** Alternative resource ID */
  id: string;
  /** Alternative resource name */
  name: string;
  /** Similarity score */
  similarity: number;
}

/**
 * Conflict error
 */
export interface ConflictError extends ErrorResponse {
  type: 'CONFLICT_ERROR';
  /** Conflict type */
  conflictType: ConflictType;
  /** Conflicting resource */
  conflictingResource?: ConflictingResource;
  /** Resolution suggestions */
  resolutions?: ConflictResolution[];
}

/**
 * Conflicting resource information
 */
export interface ConflictingResource {
  /** Resource type */
  type: string;
  /** Resource ID */
  id: string;
  /** Resource name */
  name?: string;
  /** When resource was last modified */
  lastModified: Date;
  /** Who last modified the resource */
  modifiedBy: string;
}

/**
 * Conflict resolution suggestion
 */
export interface ConflictResolution {
  /** Resolution strategy */
  strategy: string;
  /** Resolution description */
  description: string;
  /** Resolution action */
  action: string;
}

/**
 * External service error
 */
export interface ExternalServiceError extends ErrorResponse {
  type: 'EXTERNAL_SERVICE_ERROR';
  /** Service name */
  serviceName: string;
  /** Service endpoint */
  endpoint?: string;
  /** External error code */
  externalCode?: string;
  /** External error message */
  externalMessage?: string;
  /** Service status */
  serviceStatus: ServiceStatus;
}

/**
 * Database error
 */
export interface DatabaseError extends ErrorResponse {
  type: 'DATABASE_ERROR';
  /** Database operation */
  operation: DatabaseOperation;
  /** Table/collection affected */
  table?: string;
  /** Query information */
  query?: string;
  /** Connection status */
  connectionStatus: ConnectionStatus;
}

/**
 * File processing error
 */
export interface FileProcessingError extends ErrorResponse {
  type: 'FILE_PROCESSING_ERROR';
  /** File name */
  fileName?: string;
  /** File size */
  fileSize?: number;
  /** MIME type */
  mimeType?: string;
  /** Processing stage where error occurred */
  stage: FileProcessingStage;
  /** Supported formats */
  supportedFormats?: string[];
}

/**
 * Timeout error
 */
export interface TimeoutError extends ErrorResponse {
  type: 'TIMEOUT_ERROR';
  /** Timeout duration */
  timeout: number;
  /** Operation that timed out */
  operation: string;
  /** Timeout type */
  timeoutType: TimeoutType;
}

/**
 * System error
 */
export interface SystemError extends ErrorResponse {
  type: 'SYSTEM_ERROR';
  /** System component */
  component: string;
  /** Error severity */
  severity: ErrorSeverity;
  /** Impact assessment */
  impact: SystemImpact;
  /** Incident ID */
  incidentId?: string;
}

/**
 * Error types
 */
export type ErrorType = 
  | 'VALIDATION_ERROR'
  | 'AUTHENTICATION_ERROR'
  | 'AUTHORIZATION_ERROR'
  | 'NOT_FOUND_ERROR'
  | 'CONFLICT_ERROR'
  | 'BUSINESS_RULE_ERROR'
  | 'RATE_LIMIT_ERROR'
  | 'EXTERNAL_SERVICE_ERROR'
  | 'DATABASE_ERROR'
  | 'FILE_PROCESSING_ERROR'
  | 'TIMEOUT_ERROR'
  | 'SYSTEM_ERROR'
  | 'UNKNOWN_ERROR';

/**
 * Authentication challenge types
 */
export type AuthChallenge = 
  | 'PASSWORD'
  | 'TWO_FACTOR'
  | 'CAPTCHA'
  | 'EMAIL_VERIFICATION'
  | 'PHONE_VERIFICATION';

/**
 * Business rule categories
 */
export type BusinessRuleCategory = 
  | 'BUDGET_VALIDATION'
  | 'TRANSACTION_LIMITS'
  | 'APPROVAL_WORKFLOW'
  | 'DATA_INTEGRITY'
  | 'COMPLIANCE'
  | 'SECURITY';

/**
 * Error severity levels
 */
export type ErrorSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

/**
 * Rate limit types
 */
export type RateLimitType = 
  | 'REQUESTS_PER_MINUTE'
  | 'REQUESTS_PER_HOUR'
  | 'REQUESTS_PER_DAY'
  | 'CONCURRENT_REQUESTS'
  | 'BANDWIDTH'
  | 'API_CALLS';

/**
 * Conflict types
 */
export type ConflictType = 
  | 'VERSION_CONFLICT'
  | 'DUPLICATE_RESOURCE'
  | 'RESOURCE_LOCKED'
  | 'CONCURRENT_MODIFICATION'
  | 'STATE_CONFLICT';

/**
 * Service status
 */
export type ServiceStatus = 
  | 'OPERATIONAL'
  | 'DEGRADED'
  | 'OUTAGE'
  | 'MAINTENANCE'
  | 'UNKNOWN';

/**
 * Database operations
 */
export type DatabaseOperation = 
  | 'SELECT'
  | 'INSERT'
  | 'UPDATE'
  | 'DELETE'
  | 'CREATE'
  | 'DROP'
  | 'ALTER'
  | 'TRANSACTION';

/**
 * Connection status
 */
export type ConnectionStatus = 
  | 'CONNECTED'
  | 'DISCONNECTED'
  | 'TIMEOUT'
  | 'REFUSED'
  | 'ERROR';

/**
 * File processing stages
 */
export type FileProcessingStage = 
  | 'UPLOAD'
  | 'VALIDATION'
  | 'VIRUS_SCAN'
  | 'PARSING'
  | 'TRANSFORMATION'
  | 'STORAGE'
  | 'NOTIFICATION';

/**
 * Timeout types
 */
export type TimeoutType = 
  | 'REQUEST_TIMEOUT'
  | 'CONNECTION_TIMEOUT'
  | 'READ_TIMEOUT'
  | 'WRITE_TIMEOUT'
  | 'IDLE_TIMEOUT';

/**
 * System impact levels
 */
export type SystemImpact = 
  | 'NO_IMPACT'
  | 'MINOR'
  | 'MAJOR'
  | 'CRITICAL'
  | 'OUTAGE';

/**
 * Common error codes
 */
export const ErrorCodes = {
  // Authentication errors
  INVALID_CREDENTIALS: 'AUTH_001',
  TOKEN_EXPIRED: 'AUTH_002',
  TOKEN_INVALID: 'AUTH_003',
  TWO_FACTOR_REQUIRED: 'AUTH_004',
  ACCOUNT_LOCKED: 'AUTH_005',
  EMAIL_NOT_VERIFIED: 'AUTH_006',
  
  // Authorization errors
  INSUFFICIENT_PERMISSIONS: 'AUTHZ_001',
  ACCESS_DENIED: 'AUTHZ_002',
  ROLE_REQUIRED: 'AUTHZ_003',
  ENTITY_ACCESS_DENIED: 'AUTHZ_004',
  
  // Validation errors
  REQUIRED_FIELD: 'VAL_001',
  INVALID_FORMAT: 'VAL_002',
  OUT_OF_RANGE: 'VAL_003',
  INVALID_ENUM: 'VAL_004',
  DUPLICATE_VALUE: 'VAL_005',
  
  // Business rule errors
  BUDGET_EXCEEDED: 'BIZ_001',
  INVALID_FISCAL_YEAR: 'BIZ_002',
  APPROVAL_REQUIRED: 'BIZ_003',
  TRANSACTION_LIMIT_EXCEEDED: 'BIZ_004',
  ENTITY_INACTIVE: 'BIZ_005',
  
  // Resource errors
  RESOURCE_NOT_FOUND: 'RES_001',
  RESOURCE_CONFLICT: 'RES_002',
  RESOURCE_LOCKED: 'RES_003',
  RESOURCE_DELETED: 'RES_004',
  
  // System errors
  DATABASE_ERROR: 'SYS_001',
  EXTERNAL_SERVICE_ERROR: 'SYS_002',
  FILE_PROCESSING_ERROR: 'SYS_003',
  TIMEOUT_ERROR: 'SYS_004',
  RATE_LIMIT_EXCEEDED: 'SYS_005',
  
  // Generic errors
  INTERNAL_ERROR: 'GEN_001',
  BAD_REQUEST: 'GEN_002',
  UNKNOWN_ERROR: 'GEN_999'
} as const;

/**
 * HTTP status code mappings
 */
export const StatusCodes = {
  // Success
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  
  // Client errors
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  
  // Server errors
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504
} as const;