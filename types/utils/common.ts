/**
 * Common utility types used across the application
 * Includes generic helpers, conditional types, and utility interfaces
 */

/**
 * Make all properties optional
 */
export type Partial<T> = {
  [P in keyof T]?: T[P];
};

/**
 * Make all properties required
 */
export type Required<T> = {
  [P in keyof T]-?: T[P];
};

/**
 * Make specific properties optional
 */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Make specific properties required
 */
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/**
 * Pick only specific properties
 */
export type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};

/**
 * Omit specific properties
 */
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

/**
 * Extract properties with specific type
 */
export type PickByType<T, U> = Pick<T, {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T]>;

/**
 * Exclude properties with specific type
 */
export type OmitByType<T, U> = Pick<T, {
  [K in keyof T]: T[K] extends U ? never : K;
}[keyof T]>;

/**
 * Make properties readonly
 */
export type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

/**
 * Deep readonly
 */
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

/**
 * Make properties mutable
 */
export type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

/**
 * Deep mutable
 */
export type DeepMutable<T> = {
  -readonly [P in keyof T]: T[P] extends object ? DeepMutable<T[P]> : T[P];
};

/**
 * Non-nullable type
 */
export type NonNullable<T> = T extends null | undefined ? never : T;

/**
 * Extract function parameters
 */
export type Parameters<T extends (...args: any) => any> = T extends (...args: infer P) => any ? P : never;

/**
 * Extract function return type
 */
export type ReturnType<T extends (...args: any) => any> = T extends (...args: any) => infer R ? R : any;

/**
 * Extract promise type
 */
export type PromiseType<T> = T extends Promise<infer U> ? U : never;

/**
 * Extract array element type
 */
export type ArrayElement<T> = T extends (infer U)[] ? U : never;

/**
 * Deep partial type
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Nested key paths
 */
export type NestedKeyOf<T> = {
  [K in keyof T & (string | number)]: T[K] extends object 
    ? `${K}` | `${K}.${NestedKeyOf<T[K]>}`
    : `${K}`;
}[keyof T & (string | number)];

/**
 * Get type by path
 */
export type GetByPath<T, P extends string> = P extends `${infer K}.${infer Rest}`
  ? K extends keyof T
    ? GetByPath<T[K], Rest>
    : never
  : P extends keyof T
    ? T[P]
    : never;

/**
 * Union to intersection
 */
export type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends (k: infer I) => void ? I : never;

/**
 * Flatten object type
 */
export type Flatten<T> = T extends object ? UnionToIntersection<T[keyof T]> : T;

/**
 * Conditional type based on boolean
 */
export type If<C extends boolean, T, F> = C extends true ? T : F;

/**
 * Check if type is never
 */
export type IsNever<T> = [T] extends [never] ? true : false;

/**
 * Check if type is any
 */
export type IsAny<T> = 0 extends 1 & T ? true : false;

/**
 * Check if type is unknown
 */
export type IsUnknown<T> = IsAny<T> extends true ? false : unknown extends T ? true : false;

/**
 * Value of object
 */
export type ValueOf<T> = T[keyof T];

/**
 * Entry type (key-value pair)
 */
export type Entry<T> = {
  [K in keyof T]: [K, T[K]];
}[keyof T];

/**
 * Constructor type
 */
export type Constructor<T = {}> = new (...args: any[]) => T;

/**
 * Abstract constructor type
 */
export type AbstractConstructor<T = {}> = abstract new (...args: any[]) => T;

/**
 * Function type
 */
export type Fn<Args extends any[] = any[], Return = any> = (...args: Args) => Return;

/**
 * Async function type
 */
export type AsyncFn<Args extends any[] = any[], Return = any> = (...args: Args) => Promise<Return>;

/**
 * Event handler type
 */
export type EventHandler<T = any> = (event: T) => void;

/**
 * Callback type
 */
export type Callback<T = void> = () => T;

/**
 * Predicate function type
 */
export type Predicate<T = any> = (value: T) => boolean;

/**
 * Comparator function type
 */
export type Comparator<T = any> = (a: T, b: T) => number;

/**
 * Transformer function type
 */
export type Transformer<T, U = T> = (value: T) => U;

/**
 * Validator function type
 */
export type Validator<T = any> = (value: T) => boolean | string;

/**
 * Serializable types
 */
export type Serializable = 
  | string 
  | number 
  | boolean 
  | null 
  | undefined
  | SerializableObject 
  | SerializableArray;

export interface SerializableObject {
  [key: string]: Serializable;
}

export interface SerializableArray extends Array<Serializable> {}

/**
 * JSON value types
 */
export type JsonValue = 
  | string 
  | number 
  | boolean 
  | null 
  | JsonObject 
  | JsonArray;

export interface JsonObject {
  [key: string]: JsonValue;
}

export interface JsonArray extends Array<JsonValue> {}

/**
 * Dictionary type
 */
export type Dictionary<T = any> = Record<string, T>;

/**
 * Nullable type
 */
export type Nullable<T> = T | null;

/**
 * Optional type
 */
export type Optional<T> = T | undefined;

/**
 * Maybe type
 */
export type Maybe<T> = T | null | undefined;

/**
 * Brand type for nominal typing
 */
export type Brand<T, B> = T & { readonly __brand: B };

/**
 * Opaque type
 */
export type Opaque<T, K> = T & { readonly __opaque: K };

/**
 * Exact type matching
 */
export type Exact<T, U> = T extends U ? (U extends T ? T : never) : never;

/**
 * Pretty print type (for better IDE display)
 */
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

/**
 * Expand type recursively
 */
export type Expand<T> = T extends infer O ? { [K in keyof O]: O[K] } : never;

/**
 * String literal union helpers
 */
export type StringKeys<T> = Extract<keyof T, string>;
export type NumberKeys<T> = Extract<keyof T, number>;
export type SymbolKeys<T> = Extract<keyof T, symbol>;

/**
 * Type-safe object keys
 */
export type ObjectKeys<T> = Array<keyof T>;

/**
 * Type-safe object values
 */
export type ObjectValues<T> = Array<T[keyof T]>;

/**
 * Type-safe object entries
 */
export type ObjectEntries<T> = Array<Entry<T>>;

/**
 * Merge two types
 */
export type Merge<T, U> = Omit<T, keyof U> & U;

/**
 * Override properties in T with properties in U
 */
export type Override<T, U> = Omit<T, keyof U> & U;

/**
 * Make certain keys optional while keeping others required
 */
export type OptionalKeys<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Make certain keys required while keeping others optional
 */
export type RequiredKeys<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/**
 * Utility for creating tagged unions
 */
export type Tagged<Tag extends string, Type> = {
  readonly type: Tag;
} & Type;

/**
 * Extract tag from tagged union
 */
export type TagOf<T> = T extends { type: infer U } ? U : never;

/**
 * Extract payload from tagged union
 */
export type PayloadOf<T> = Omit<T, 'type'>;

/**
 * Utility for creating result types
 */
export type Result<T, E = Error> = 
  | { success: true; data: T; error?: never }
  | { success: false; data?: never; error: E };

/**
 * Utility for creating option types
 */
export type Option<T> = 
  | { some: true; value: T }
  | { some: false; value?: never };

/**
 * ID types for different entities
 */
export type EntityId = Brand<string, 'EntityId'>;
export type UserId = Brand<string, 'UserId'>;
export type BudgetId = Brand<string, 'BudgetId'>;
export type TransactionId = Brand<string, 'TransactionId'>;
export type FlowId = Brand<string, 'FlowId'>;

/**
 * Timestamp type
 */
export type Timestamp = Brand<number, 'Timestamp'>;

/**
 * URL type
 */
export type URL = Brand<string, 'URL'>;

/**
 * Email type
 */
export type Email = Brand<string, 'Email'>;

/**
 * Phone number type
 */
export type PhoneNumber = Brand<string, 'PhoneNumber'>;

/**
 * Currency amount type
 */
export type CurrencyAmount = Brand<number, 'CurrencyAmount'>;

/**
 * Percentage type
 */
export type Percentage = Brand<number, 'Percentage'>;

/**
 * Create a type that excludes methods
 */
export type DataOnly<T> = Pick<T, {
  [K in keyof T]: T[K] extends Function ? never : K;
}[keyof T]>;

/**
 * Create a type that only includes methods
 */
export type MethodsOnly<T> = Pick<T, {
  [K in keyof T]: T[K] extends Function ? K : never;
}[keyof T]>;

/**
 * Utility for function overloading
 */
export type Overload<T> = T extends {
  (...args: infer A1): infer R1;
  (...args: infer A2): infer R2;
  (...args: infer A3): infer R3;
  (...args: infer A4): infer R4;
} ? {
  (...args: A1): R1;
  (...args: A2): R2;
  (...args: A3): R3;
  (...args: A4): R4;
} : T extends {
  (...args: infer A1): infer R1;
  (...args: infer A2): infer R2;
  (...args: infer A3): infer R3;
} ? {
  (...args: A1): R1;
  (...args: A2): R2;
  (...args: A3): R3;
} : T extends {
  (...args: infer A1): infer R1;
  (...args: infer A2): infer R2;
} ? {
  (...args: A1): R1;
  (...args: A2): R2;
} : T;