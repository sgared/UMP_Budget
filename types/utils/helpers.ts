/**
 * Helper types and utilities for specific functionality
 * Includes date handling, string manipulation, and data transformation utilities
 */

/**
 * Date utility types
 */

/**
 * ISO date string format
 */
export type ISODateString = string;

/**
 * Date range utility
 */
export interface DateRange {
  /** Start date */
  start: Date;
  /** End date */
  end: Date;
}

/**
 * Date period types
 */
export type DatePeriod = 
  | 'day'
  | 'week'
  | 'month'
  | 'quarter'
  | 'year'
  | 'custom';

/**
 * Date format options
 */
export interface DateFormatOptions {
  /** Date format style */
  dateStyle?: 'full' | 'long' | 'medium' | 'short';
  /** Time format style */
  timeStyle?: 'full' | 'long' | 'medium' | 'short';
  /** Locale */
  locale?: string;
  /** Timezone */
  timeZone?: string;
  /** 12/24 hour format */
  hour12?: boolean;
}

/**
 * Fiscal year configuration
 */
export interface FiscalYear {
  /** Fiscal year number */
  year: number;
  /** Start date */
  startDate: Date;
  /** End date */
  endDate: Date;
  /** Fiscal year label */
  label: string;
}

/**
 * String utility types
 */

/**
 * String template literal utilities
 */
export type Split<S extends string, D extends string> = 
  string extends S ? string[] :
  S extends '' ? [] :
  S extends `${infer T}${D}${infer U}` ? [T, ...Split<U, D>] : [S];

export type Join<T extends string[], D extends string> = 
  T extends [] ? '' :
  T extends [infer F] ? F :
  T extends [infer F, ...infer R] ? 
    F extends string ? 
      R extends string[] ? 
        `${F}${D}${Join<R, D>}` : never 
      : never 
    : never;

/**
 * Capitalize first letter
 */
export type Capitalize<S extends string> = S extends `${infer F}${infer R}` 
  ? `${Uppercase<F>}${R}` 
  : S;

/**
 * Uncapitalize first letter
 */
export type Uncapitalize<S extends string> = S extends `${infer F}${infer R}` 
  ? `${Lowercase<F>}${R}` 
  : S;

/**
 * Convert to kebab-case
 */
export type KebabCase<S extends string> = S extends `${infer F}${infer R}`
  ? F extends Uppercase<F>
    ? F extends Lowercase<F>
      ? `${F}${KebabCase<R>}`
      : `-${Lowercase<F>}${KebabCase<R>}`
    : `${F}${KebabCase<R>}`
  : S;

/**
 * Convert to snake_case
 */
export type SnakeCase<S extends string> = S extends `${infer F}${infer R}`
  ? F extends Uppercase<F>
    ? F extends Lowercase<F>
      ? `${F}${SnakeCase<R>}`
      : `_${Lowercase<F>}${SnakeCase<R>}`
    : `${F}${SnakeCase<R>}`
  : S;

/**
 * Convert to camelCase
 */
export type CamelCase<S extends string> = S extends `${infer F}_${infer R}`
  ? `${F}${Capitalize<CamelCase<R>>}`
  : S extends `${infer F}-${infer R}`
    ? `${F}${Capitalize<CamelCase<R>>}`
    : S;

/**
 * Convert to PascalCase
 */
export type PascalCase<S extends string> = Capitalize<CamelCase<S>>;

/**
 * String includes check
 */
export type Includes<S extends string, T extends string> = S extends `${string}${T}${string}` ? true : false;

/**
 * String starts with check
 */
export type StartsWith<S extends string, T extends string> = S extends `${T}${string}` ? true : false;

/**
 * String ends with check
 */
export type EndsWith<S extends string, T extends string> = S extends `${string}${T}` ? true : false;

/**
 * Number utility types
 */

/**
 * Range of numbers
 */
export type Range<
  From extends number,
  To extends number,
  Result extends number[] = []
> = Result['length'] extends To
  ? Result[number]
  : Range<From, To, [...Result, Result['length']]>;

/**
 * Absolute value type
 */
export type Abs<N extends number> = `${N}` extends `-${infer P}` 
  ? P extends `${number}` 
    ? P 
    : never 
  : N;

/**
 * Currency formatting options
 */
export interface CurrencyFormatOptions {
  /** Currency code */
  currency: string;
  /** Locale */
  locale?: string;
  /** Show currency symbol */
  showSymbol?: boolean;
  /** Decimal places */
  decimals?: number;
  /** Use grouping separator */
  useGrouping?: boolean;
}

/**
 * Number formatting options
 */
export interface NumberFormatOptions {
  /** Locale */
  locale?: string;
  /** Minimum decimal places */
  minimumFractionDigits?: number;
  /** Maximum decimal places */
  maximumFractionDigits?: number;
  /** Use grouping separator */
  useGrouping?: boolean;
  /** Notation style */
  notation?: 'standard' | 'scientific' | 'engineering' | 'compact';
}

/**
 * Array utility types
 */

/**
 * Array element at specific index
 */
export type At<T extends readonly unknown[], N extends number> = T[N];

/**
 * First element of array
 */
export type Head<T extends readonly unknown[]> = T extends readonly [infer H, ...unknown[]] ? H : never;

/**
 * Last element of array
 */
export type Tail<T extends readonly unknown[]> = T extends readonly [...unknown[], infer L] ? L : never;

/**
 * Array without first element
 */
export type Rest<T extends readonly unknown[]> = T extends readonly [unknown, ...infer R] ? R : never;

/**
 * Array without last element
 */
export type Init<T extends readonly unknown[]> = T extends readonly [...infer I, unknown] ? I : never;

/**
 * Array length
 */
export type Length<T extends readonly unknown[]> = T['length'];

/**
 * Reverse array
 */
export type Reverse<T extends readonly unknown[]> = T extends readonly [...infer Rest, infer Last]
  ? [Last, ...Reverse<Rest>]
  : [];

/**
 * Flatten array one level
 */
export type FlattenOne<T extends readonly unknown[]> = T extends readonly [infer F, ...infer R]
  ? F extends readonly unknown[]
    ? [...F, ...FlattenOne<R>]
    : [F, ...FlattenOne<R>]
  : [];

/**
 * Check if array includes element
 */
export type ArrayIncludes<T extends readonly unknown[], U> = T extends readonly [infer F, ...infer R]
  ? F extends U
    ? true
    : ArrayIncludes<R, U>
  : false;

/**
 * Sort configuration
 */
export interface SortConfig<T> {
  /** Field to sort by */
  field: keyof T;
  /** Sort direction */
  direction: 'asc' | 'desc';
  /** Compare function */
  compare?: (a: T, b: T) => number;
}

/**
 * Filter configuration
 */
export interface FilterConfig<T> {
  /** Field to filter by */
  field: keyof T;
  /** Filter operator */
  operator: FilterOperator;
  /** Filter value */
  value: any;
  /** Case sensitive */
  caseSensitive?: boolean;
}

/**
 * Filter operators
 */
export type FilterOperator = 
  | 'equals'
  | 'not_equals'
  | 'contains'
  | 'not_contains'
  | 'starts_with'
  | 'ends_with'
  | 'greater_than'
  | 'less_than'
  | 'greater_than_or_equal'
  | 'less_than_or_equal'
  | 'in'
  | 'not_in'
  | 'between'
  | 'is_null'
  | 'is_not_null'
  | 'is_empty'
  | 'is_not_empty';

/**
 * Search configuration
 */
export interface SearchConfig<T> {
  /** Fields to search in */
  fields: (keyof T)[];
  /** Search term */
  term: string;
  /** Case sensitive */
  caseSensitive?: boolean;
  /** Exact match */
  exact?: boolean;
  /** Search operator */
  operator?: 'and' | 'or';
}

/**
 * Pagination utility
 */
export interface PaginationUtil {
  /** Calculate offset */
  getOffset: (page: number, limit: number) => number;
  /** Calculate total pages */
  getTotalPages: (total: number, limit: number) => number;
  /** Get page range */
  getPageRange: (current: number, total: number, delta?: number) => number[];
}

/**
 * Validation utilities
 */
export interface ValidationUtils {
  /** Email validation */
  isEmail: (email: string) => boolean;
  /** URL validation */
  isURL: (url: string) => boolean;
  /** Phone validation */
  isPhone: (phone: string) => boolean;
  /** Credit card validation */
  isCreditCard: (card: string) => boolean;
  /** Postal code validation */
  isPostalCode: (code: string, country?: string) => boolean;
}

/**
 * Object path utilities
 */
export type ObjectPath<T, K extends string = ''> = {
  [P in keyof T]: P extends string
    ? T[P] extends object
      ? K extends ''
        ? P | ObjectPath<T[P], P>
        : `${K}.${P}` | ObjectPath<T[P], `${K}.${P}`>
      : K extends ''
        ? P
        : `${K}.${P}`
    : never;
}[keyof T];

/**
 * Deep get utility type
 */
export type DeepGet<T, P extends string> = P extends `${infer K}.${infer R}`
  ? K extends keyof T
    ? DeepGet<T[K], R>
    : never
  : P extends keyof T
    ? T[P]
    : never;

/**
 * Deep set utility type
 */
export type DeepSet<T, P extends string, V> = P extends `${infer K}.${infer R}`
  ? K extends keyof T
    ? Omit<T, K> & Record<K, DeepSet<T[K], R, V>>
    : T & Record<K, DeepSet<{}, R, V>>
  : Omit<T, P> & Record<P, V>;

/**
 * Event emitter type
 */
export interface EventMap {
  [event: string]: (...args: any[]) => void;
}

export interface EventEmitter<T extends EventMap> {
  on<K extends keyof T>(event: K, listener: T[K]): void;
  off<K extends keyof T>(event: K, listener: T[K]): void;
  emit<K extends keyof T>(event: K, ...args: Parameters<T[K]>): void;
  once<K extends keyof T>(event: K, listener: T[K]): void;
  removeAllListeners<K extends keyof T>(event?: K): void;
}

/**
 * State machine types
 */
export interface StateMachine<S extends string, E extends string> {
  /** Current state */
  state: S;
  /** Transition function */
  transition: (event: E) => S;
  /** Check if transition is allowed */
  canTransition: (event: E) => boolean;
  /** Get allowed transitions from current state */
  getAllowedTransitions: () => E[];
}

/**
 * Cache utility types
 */
export interface CacheEntry<T> {
  /** Cached value */
  value: T;
  /** Timestamp when cached */
  timestamp: number;
  /** TTL in milliseconds */
  ttl: number;
  /** Check if expired */
  isExpired: () => boolean;
}

export interface Cache<K, V> {
  /** Get cached value */
  get: (key: K) => V | undefined;
  /** Set cached value */
  set: (key: K, value: V, ttl?: number) => void;
  /** Delete cached value */
  delete: (key: K) => boolean;
  /** Clear all cached values */
  clear: () => void;
  /** Check if key exists */
  has: (key: K) => boolean;
  /** Get cache size */
  size: () => number;
}

/**
 * Throttle and debounce utilities
 */
export interface ThrottleOptions {
  /** Leading edge trigger */
  leading?: boolean;
  /** Trailing edge trigger */
  trailing?: boolean;
}

export interface DebounceOptions {
  /** Leading edge trigger */
  leading?: boolean;
  /** Trailing edge trigger */
  trailing?: boolean;
  /** Maximum wait time */
  maxWait?: number;
}

export type ThrottledFunction<T extends (...args: any[]) => any> = {
  (...args: Parameters<T>): void;
  cancel: () => void;
  flush: () => ReturnType<T> | undefined;
};

export type DebouncedFunction<T extends (...args: any[]) => any> = {
  (...args: Parameters<T>): void;
  cancel: () => void;
  flush: () => ReturnType<T> | undefined;
};