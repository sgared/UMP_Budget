/**
 * Pagination types for API responses and requests
 * Includes cursor-based and offset-based pagination
 */

/**
 * Base pagination interface
 */
export interface BasePagination {
  /** Total number of items */
  total: number;
  /** Number of items per page */
  limit: number;
  /** Whether there are more items */
  hasMore: boolean;
}

/**
 * Offset-based pagination (traditional page-based)
 */
export interface OffsetPagination extends BasePagination {
  /** Current page number (1-based) */
  page: number;
  /** Current offset */
  offset: number;
  /** Total number of pages */
  totalPages: number;
  /** Has previous page */
  hasPrevious: boolean;
  /** Has next page */
  hasNext: boolean;
  /** Previous page number */
  previousPage?: number;
  /** Next page number */
  nextPage?: number;
}

/**
 * Cursor-based pagination (for real-time data)
 */
export interface CursorPagination extends BasePagination {
  /** Cursor for the next page */
  nextCursor?: string;
  /** Cursor for the previous page */
  previousCursor?: string;
  /** Current cursor position */
  currentCursor?: string;
  /** Cursor field (e.g., 'id', 'createdAt') */
  cursorField: string;
}

/**
 * Pagination links for navigation
 */
export interface PaginationLinks {
  /** Link to first page */
  first?: string;
  /** Link to previous page */
  previous?: string;
  /** Link to current page */
  self: string;
  /** Link to next page */
  next?: string;
  /** Link to last page */
  last?: string;
}

/**
 * Pagination metadata
 */
export interface PaginationMetadata {
  /** Current page info */
  current: PageInfo;
  /** Available page sizes */
  availablePageSizes?: number[];
  /** Default page size */
  defaultPageSize: number;
  /** Maximum page size */
  maxPageSize: number;
  /** Minimum page size */
  minPageSize: number;
}

/**
 * Page information
 */
export interface PageInfo {
  /** Page number */
  page: number;
  /** Page size */
  size: number;
  /** Number of items on current page */
  itemsOnPage: number;
  /** Page generation timestamp */
  timestamp: Date;
}

/**
 * Pagination request parameters
 */
export interface PaginationParams {
  /** Page number for offset pagination */
  page?: number;
  /** Number of items per page */
  limit?: number;
  /** Offset for offset pagination */
  offset?: number;
  /** Cursor for cursor pagination */
  cursor?: string;
  /** Cursor direction */
  direction?: CursorDirection;
}

/**
 * Sorting parameters for paginated results
 */
export interface SortParams {
  /** Field to sort by */
  field: string;
  /** Sort order */
  order: SortOrder;
  /** Secondary sort field */
  secondaryField?: string;
  /** Secondary sort order */
  secondaryOrder?: SortOrder;
}

/**
 * Advanced pagination with filtering
 */
export interface FilteredPagination extends OffsetPagination {
  /** Applied filters */
  filters: PaginationFilter[];
  /** Filter summary */
  filterSummary: FilterSummary;
}

/**
 * Pagination filter
 */
export interface PaginationFilter {
  /** Filter field */
  field: string;
  /** Filter operator */
  operator: FilterOperator;
  /** Filter value */
  value: any;
  /** Filter display label */
  label?: string;
}

/**
 * Filter summary
 */
export interface FilterSummary {
  /** Number of active filters */
  activeFilters: number;
  /** Total items without filters */
  totalWithoutFilters: number;
  /** Percentage of items shown */
  percentageShown: number;
  /** Quick filter options */
  quickFilters?: QuickFilter[];
}

/**
 * Quick filter option
 */
export interface QuickFilter {
  /** Filter name */
  name: string;
  /** Filter label */
  label: string;
  /** Filter value */
  value: string;
  /** Number of matching items */
  count: number;
}

/**
 * Paginated collection wrapper
 */
export interface PaginatedCollection<T> {
  /** Collection items */
  items: T[];
  /** Pagination information */
  pagination: OffsetPagination | CursorPagination;
  /** Navigation links */
  links?: PaginationLinks;
  /** Collection metadata */
  metadata?: CollectionMetadata;
}

/**
 * Collection metadata
 */
export interface CollectionMetadata {
  /** Collection name */
  name?: string;
  /** Collection description */
  description?: string;
  /** Last updated timestamp */
  lastUpdated?: Date;
  /** Cache information */
  cache?: CacheMetadata;
  /** Aggregation info */
  aggregations?: AggregationInfo[];
}

/**
 * Cache metadata
 */
export interface CacheMetadata {
  /** Cache key */
  key: string;
  /** Cache timestamp */
  timestamp: Date;
  /** Cache TTL in seconds */
  ttl: number;
  /** Cache hit status */
  hit: boolean;
}

/**
 * Aggregation information
 */
export interface AggregationInfo {
  /** Aggregation field */
  field: string;
  /** Aggregation type */
  type: AggregationType;
  /** Aggregation result */
  value: number;
  /** Aggregation label */
  label?: string;
}

/**
 * Infinite scroll pagination
 */
export interface InfiniteScrollPagination {
  /** Items loaded */
  items: any[];
  /** Loading state */
  loading: boolean;
  /** Error state */
  error?: string;
  /** Has more items to load */
  hasMore: boolean;
  /** Next cursor/offset */
  nextToken?: string;
  /** Load more function */
  loadMore: () => Promise<void>;
}

/**
 * Virtual pagination for large datasets
 */
export interface VirtualPagination {
  /** Total item count */
  totalItems: number;
  /** Visible range start */
  rangeStart: number;
  /** Visible range end */
  rangeEnd: number;
  /** Item height (for virtual scrolling) */
  itemHeight: number;
  /** Container height */
  containerHeight: number;
  /** Scroll position */
  scrollTop: number;
}

/**
 * Search pagination
 */
export interface SearchPagination extends OffsetPagination {
  /** Search query */
  query: string;
  /** Search filters */
  searchFilters?: SearchFilter[];
  /** Search suggestions */
  suggestions?: string[];
  /** Search time (ms) */
  searchTime?: number;
}

/**
 * Search filter
 */
export interface SearchFilter {
  /** Filter type */
  type: string;
  /** Filter field */
  field: string;
  /** Filter value */
  value: any;
  /** Filter label */
  label: string;
  /** Filter active state */
  active: boolean;
}

/**
 * Cursor direction for cursor-based pagination
 */
export type CursorDirection = 'forward' | 'backward';

/**
 * Sort order
 */
export type SortOrder = 'asc' | 'desc';

/**
 * Filter operators
 */
export type FilterOperator = 
  | 'equals'
  | 'not_equals'
  | 'greater_than'
  | 'greater_than_or_equal'
  | 'less_than'
  | 'less_than_or_equal'
  | 'contains'
  | 'starts_with'
  | 'ends_with'
  | 'in'
  | 'not_in'
  | 'between'
  | 'is_null'
  | 'is_not_null';

/**
 * Aggregation types
 */
export type AggregationType = 
  | 'count'
  | 'sum'
  | 'average'
  | 'min'
  | 'max'
  | 'distinct_count';

/**
 * Pagination strategy
 */
export type PaginationStrategy = 'offset' | 'cursor' | 'search' | 'infinite' | 'virtual';

/**
 * Page size options
 */
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100, 200] as const;

/**
 * Default pagination settings
 */
export const DEFAULT_PAGINATION = {
  page: 1,
  limit: 25,
  maxPageSize: 1000,
  minPageSize: 1,
  defaultPageSize: 25
} as const;