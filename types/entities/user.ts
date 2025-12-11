/**
 * User-related type definitions for authentication, authorization, and user management
 * Includes user profiles, roles, permissions, and preferences
 */

import { GovernmentType } from './government';

/**
 * User account information
 */
export interface User {
  /** Unique user identifier */
  id: string;
  /** User's email address (used for login) */
  email: string;
  /** User's display name */
  displayName: string;
  /** First name */
  firstName: string;
  /** Last name */
  lastName: string;
  /** Profile image URL */
  avatarUrl?: string;
  /** Phone number */
  phone?: string;
  /** User role */
  role: UserRole;
  /** Account status */
  status: UserStatus;
  /** Government entities the user has access to */
  entityAccess: EntityAccess[];
  /** User preferences */
  preferences: UserPreferences;
  /** Authentication information */
  auth: AuthInfo;
  /** Profile metadata */
  profile: UserProfile;
  /** Account timestamps */
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
}

/**
 * Entity access permissions for users
 */
export interface EntityAccess {
  /** Government entity ID */
  entityId: string;
  /** Entity type */
  entityType: GovernmentType;
  /** Access level */
  accessLevel: AccessLevel;
  /** Specific permissions */
  permissions: Permission[];
  /** Access granted date */
  grantedAt: Date;
  /** Access granted by whom */
  grantedBy: string;
  /** Access expiration date */
  expiresAt?: Date;
}

/**
 * User permissions
 */
export interface Permission {
  /** Permission identifier */
  id: string;
  /** Permission name */
  name: string;
  /** Permission category */
  category: PermissionCategory;
  /** Resource this permission applies to */
  resource: string;
  /** Actions allowed */
  actions: PermissionAction[];
  /** Conditions or restrictions */
  conditions?: PermissionCondition[];
}

/**
 * Permission condition
 */
export interface PermissionCondition {
  /** Condition type */
  type: ConditionType;
  /** Condition value */
  value: string;
  /** Condition operator */
  operator: ConditionOperator;
}

/**
 * User preferences and settings
 */
export interface UserPreferences {
  /** UI/UX preferences */
  ui: UIPreferences;
  /** Notification preferences */
  notifications: NotificationPreferences;
  /** Data and privacy preferences */
  privacy: PrivacyPreferences;
  /** Dashboard customization */
  dashboard: DashboardPreferences;
  /** Regional settings */
  regional: RegionalPreferences;
}

/**
 * UI/UX preferences
 */
export interface UIPreferences {
  /** Color theme */
  theme: Theme;
  /** Language preference */
  language: string;
  /** Timezone */
  timezone: string;
  /** Date format preference */
  dateFormat: DateFormat;
  /** Number format preference */
  numberFormat: NumberFormat;
  /** Accessibility settings */
  accessibility: AccessibilitySettings;
}

/**
 * Accessibility settings
 */
export interface AccessibilitySettings {
  /** High contrast mode */
  highContrast: boolean;
  /** Font size multiplier */
  fontSize: FontSize;
  /** Screen reader optimization */
  screenReader: boolean;
  /** Keyboard navigation preference */
  keyboardNavigation: boolean;
  /** Motion reduction */
  reduceMotion: boolean;
}

/**
 * Notification preferences
 */
export interface NotificationPreferences {
  /** Email notifications */
  email: EmailNotifications;
  /** In-app notifications */
  inApp: InAppNotifications;
  /** SMS notifications */
  sms: SMSNotifications;
  /** Push notifications */
  push: PushNotifications;
}

/**
 * Email notification settings
 */
export interface EmailNotifications {
  /** Enable email notifications */
  enabled: boolean;
  /** Frequency preference */
  frequency: NotificationFrequency;
  /** Types of notifications to receive */
  types: NotificationType[];
  /** Digest mode */
  digest: boolean;
}

/**
 * In-app notification settings
 */
export interface InAppNotifications {
  /** Enable in-app notifications */
  enabled: boolean;
  /** Show notification badges */
  showBadges: boolean;
  /** Notification sound */
  sound: boolean;
  /** Auto-dismiss time */
  autoDismiss: number;
}

/**
 * SMS notification settings
 */
export interface SMSNotifications {
  /** Enable SMS notifications */
  enabled: boolean;
  /** Phone number for SMS */
  phoneNumber?: string;
  /** Types of notifications for SMS */
  types: NotificationType[];
}

/**
 * Push notification settings
 */
export interface PushNotifications {
  /** Enable push notifications */
  enabled: boolean;
  /** Device tokens */
  deviceTokens: string[];
  /** Types of notifications for push */
  types: NotificationType[];
}

/**
 * Privacy preferences
 */
export interface PrivacyPreferences {
  /** Data sharing consent */
  dataSharing: DataSharingSettings;
  /** Analytics tracking */
  analytics: AnalyticsSettings;
  /** Cookie preferences */
  cookies: CookieSettings;
  /** Data retention preferences */
  dataRetention: DataRetentionSettings;
}

/**
 * Data sharing settings
 */
export interface DataSharingSettings {
  /** Allow data sharing for research */
  research: boolean;
  /** Allow data sharing for analytics */
  analytics: boolean;
  /** Allow data sharing with partners */
  partners: boolean;
  /** Anonymization preference */
  anonymize: boolean;
}

/**
 * Analytics settings
 */
export interface AnalyticsSettings {
  /** Enable usage analytics */
  usage: boolean;
  /** Enable performance analytics */
  performance: boolean;
  /** Enable error tracking */
  errors: boolean;
}

/**
 * Cookie settings
 */
export interface CookieSettings {
  /** Essential cookies (always enabled) */
  essential: boolean;
  /** Functional cookies */
  functional: boolean;
  /** Analytics cookies */
  analytics: boolean;
  /** Marketing cookies */
  marketing: boolean;
}

/**
 * Data retention settings
 */
export interface DataRetentionSettings {
  /** Retain search history */
  searchHistory: boolean;
  /** Retain activity logs */
  activityLogs: boolean;
  /** Retention period preference */
  retentionPeriod: RetentionPeriod;
}

/**
 * Dashboard preferences
 */
export interface DashboardPreferences {
  /** Default dashboard layout */
  layout: DashboardLayout;
  /** Visible widgets */
  widgets: DashboardWidget[];
  /** Default entity filter */
  defaultEntity?: string;
  /** Default time range */
  defaultTimeRange: TimeRange;
  /** Refresh interval */
  refreshInterval: number;
}

/**
 * Dashboard widget configuration
 */
export interface DashboardWidget {
  /** Widget identifier */
  id: string;
  /** Widget type */
  type: WidgetType;
  /** Widget position */
  position: WidgetPosition;
  /** Widget size */
  size: WidgetSize;
  /** Widget configuration */
  config: Record<string, any>;
  /** Widget visibility */
  visible: boolean;
}

/**
 * Widget position
 */
export interface WidgetPosition {
  /** X coordinate */
  x: number;
  /** Y coordinate */
  y: number;
}

/**
 * Widget size
 */
export interface WidgetSize {
  /** Width in grid units */
  width: number;
  /** Height in grid units */
  height: number;
}

/**
 * Regional preferences
 */
export interface RegionalPreferences {
  /** Country code */
  country: string;
  /** State/province */
  state: string;
  /** Currency preference */
  currency: string;
  /** Measurement units */
  units: MeasurementUnits;
}

/**
 * Authentication information
 */
export interface AuthInfo {
  /** Authentication provider */
  provider: AuthProvider;
  /** Provider-specific user ID */
  providerId?: string;
  /** Two-factor authentication enabled */
  twoFactorEnabled: boolean;
  /** Password last changed */
  passwordChangedAt?: Date;
  /** Failed login attempts */
  failedLoginAttempts: number;
  /** Account locked until */
  lockedUntil?: Date;
  /** Email verification status */
  emailVerified: boolean;
  /** Phone verification status */
  phoneVerified: boolean;
}

/**
 * User profile information
 */
export interface UserProfile {
  /** Job title */
  title?: string;
  /** Organization */
  organization?: string;
  /** Department */
  department?: string;
  /** Bio or description */
  bio?: string;
  /** Areas of expertise */
  expertise: string[];
  /** Social media links */
  socialLinks?: SocialLinks;
  /** Public profile visibility */
  public: boolean;
}

/**
 * Social media links
 */
export interface SocialLinks {
  /** LinkedIn profile */
  linkedin?: string;
  /** Twitter profile */
  twitter?: string;
  /** Professional website */
  website?: string;
}

/**
 * User roles
 */
export type UserRole = 
  | 'super_admin' 
  | 'admin' 
  | 'entity_admin' 
  | 'analyst' 
  | 'viewer' 
  | 'public';

/**
 * User status
 */
export type UserStatus = 
  | 'active' 
  | 'inactive' 
  | 'suspended' 
  | 'pending_verification' 
  | 'deactivated';

/**
 * Access levels
 */
export type AccessLevel = 
  | 'full' 
  | 'read_write' 
  | 'read_only' 
  | 'limited' 
  | 'no_access';

/**
 * Permission categories
 */
export type PermissionCategory = 
  | 'budget' 
  | 'transaction' 
  | 'flow' 
  | 'entity' 
  | 'user' 
  | 'report' 
  | 'system';

/**
 * Permission actions
 */
export type PermissionAction = 
  | 'create' 
  | 'read' 
  | 'update' 
  | 'delete' 
  | 'approve' 
  | 'export' 
  | 'import';

/**
 * Condition types
 */
export type ConditionType = 
  | 'time_based' 
  | 'location_based' 
  | 'role_based' 
  | 'entity_based' 
  | 'amount_based';

/**
 * Condition operators
 */
export type ConditionOperator = 
  | 'equals' 
  | 'not_equals' 
  | 'greater_than' 
  | 'less_than' 
  | 'contains' 
  | 'in' 
  | 'not_in';

/**
 * UI themes
 */
export type Theme = 'light' | 'dark' | 'auto' | 'high_contrast';

/**
 * Date formats
 */
export type DateFormat = 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY-MM-DD' | 'YYYY/MM/DD';

/**
 * Number formats
 */
export type NumberFormat = 'US' | 'EU' | 'UK' | 'custom';

/**
 * Font sizes
 */
export type FontSize = 'small' | 'medium' | 'large' | 'extra_large';

/**
 * Notification frequencies
 */
export type NotificationFrequency = 
  | 'immediate' 
  | 'hourly' 
  | 'daily' 
  | 'weekly' 
  | 'monthly';

/**
 * Notification types
 */
export type NotificationType = 
  | 'budget_update' 
  | 'transaction_alert' 
  | 'system_maintenance' 
  | 'security_alert' 
  | 'report_ready' 
  | 'deadline_reminder';

/**
 * Data retention periods
 */
export type RetentionPeriod = 
  | '30_days' 
  | '90_days' 
  | '1_year' 
  | '2_years' 
  | '5_years' 
  | 'indefinite';

/**
 * Dashboard layouts
 */
export type DashboardLayout = 'grid' | 'list' | 'cards' | 'custom';

/**
 * Widget types
 */
export type WidgetType = 
  | 'budget_summary' 
  | 'transaction_chart' 
  | 'flow_diagram' 
  | 'entity_overview' 
  | 'recent_activity' 
  | 'custom_chart';

/**
 * Time ranges
 */
export type TimeRange = 
  | 'last_7_days' 
  | 'last_30_days' 
  | 'last_quarter' 
  | 'last_year' 
  | 'current_fiscal_year' 
  | 'custom';

/**
 * Measurement units
 */
export type MeasurementUnits = 'metric' | 'imperial';

/**
 * Authentication providers
 */
export type AuthProvider = 
  | 'local' 
  | 'google' 
  | 'microsoft' 
  | 'okta' 
  | 'saml' 
  | 'ldap';