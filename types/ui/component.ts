/**
 * UI component types for React components and interfaces
 * Includes props, states, and component-specific types
 */

import { ReactNode, ComponentType, CSSProperties } from 'react';
import { Budget, Transaction, FinancialFlow, GovernmentEntity } from '../entities';

/**
 * Base component props
 */
export interface BaseComponentProps {
  /** Component CSS class name */
  className?: string;
  /** Inline styles */
  style?: CSSProperties;
  /** Component ID */
  id?: string;
  /** Test ID for testing */
  testId?: string;
  /** Accessibility label */
  ariaLabel?: string;
  /** Children elements */
  children?: ReactNode;
}

/**
 * Loading state props
 */
export interface LoadingProps {
  /** Loading state */
  loading?: boolean;
  /** Loading text */
  loadingText?: string;
  /** Loading component */
  loadingComponent?: ComponentType;
}

/**
 * Error state props
 */
export interface ErrorProps {
  /** Error state */
  error?: string | Error | null;
  /** Error component */
  errorComponent?: ComponentType<{ error: string | Error }>;
  /** Error retry function */
  onRetry?: () => void;
}

/**
 * Button component props
 */
export interface ButtonProps extends BaseComponentProps, LoadingProps {
  /** Button variant */
  variant?: ButtonVariant;
  /** Button size */
  size?: ButtonSize;
  /** Disabled state */
  disabled?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  /** Icon before text */
  iconBefore?: ReactNode;
  /** Icon after text */
  iconAfter?: ReactNode;
  /** Full width */
  fullWidth?: boolean;
}

/**
 * Input component props
 */
export interface InputProps extends BaseComponentProps {
  /** Input type */
  type?: InputType;
  /** Input value */
  value?: string | number;
  /** Placeholder text */
  placeholder?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
  /** Input change handler */
  onChange?: (value: string | number) => void;
  /** Input blur handler */
  onBlur?: () => void;
  /** Input focus handler */
  onFocus?: () => void;
  /** Error message */
  error?: string;
  /** Helper text */
  helperText?: string;
  /** Input label */
  label?: string;
  /** Auto-complete attribute */
  autoComplete?: string;
}

/**
 * Select component props
 */
export interface SelectProps<T = any> extends BaseComponentProps {
  /** Select options */
  options: SelectOption<T>[];
  /** Selected value */
  value?: T;
  /** Multiple selection */
  multiple?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
  /** Change handler */
  onChange?: (value: T | T[]) => void;
  /** Error message */
  error?: string;
  /** Label */
  label?: string;
  /** Searchable */
  searchable?: boolean;
  /** Clear button */
  clearable?: boolean;
}

/**
 * Select option
 */
export interface SelectOption<T = any> {
  /** Option value */
  value: T;
  /** Option label */
  label: string;
  /** Option disabled */
  disabled?: boolean;
  /** Option group */
  group?: string;
  /** Option description */
  description?: string;
  /** Option icon */
  icon?: ReactNode;
}

/**
 * Table component props
 */
export interface TableProps<T = any> extends BaseComponentProps, LoadingProps, ErrorProps {
  /** Table columns */
  columns: TableColumn<T>[];
  /** Table data */
  data: T[];
  /** Row key extractor */
  keyExtractor: (item: T, index: number) => string;
  /** Sorting configuration */
  sorting?: TableSorting;
  /** Pagination configuration */
  pagination?: TablePagination;
  /** Row selection */
  selection?: TableSelection<T>;
  /** Row click handler */
  onRowClick?: (item: T, index: number) => void;
  /** Empty state component */
  emptyComponent?: ComponentType;
  /** Table variant */
  variant?: TableVariant;
}

/**
 * Table column definition
 */
export interface TableColumn<T = any> {
  /** Column key */
  key: string;
  /** Column title */
  title: string;
  /** Data accessor */
  accessor?: keyof T | ((item: T) => any);
  /** Custom render function */
  render?: (value: any, item: T, index: number) => ReactNode;
  /** Column width */
  width?: number | string;
  /** Sortable column */
  sortable?: boolean;
  /** Column alignment */
  align?: 'left' | 'center' | 'right';
  /** Column fixed position */
  fixed?: 'left' | 'right';
  /** Column hidden */
  hidden?: boolean;
  /** Column group */
  group?: string;
}

/**
 * Table sorting configuration
 */
export interface TableSorting {
  /** Sort field */
  field?: string;
  /** Sort direction */
  direction?: 'asc' | 'desc';
  /** Sort change handler */
  onChange?: (field: string, direction: 'asc' | 'desc') => void;
}

/**
 * Table pagination configuration
 */
export interface TablePagination {
  /** Current page */
  page: number;
  /** Page size */
  pageSize: number;
  /** Total items */
  total: number;
  /** Page change handler */
  onPageChange?: (page: number) => void;
  /** Page size change handler */
  onPageSizeChange?: (pageSize: number) => void;
}

/**
 * Table selection configuration
 */
export interface TableSelection<T = any> {
  /** Selected items */
  selectedItems: T[];
  /** Selection change handler */
  onChange?: (selectedItems: T[]) => void;
  /** Row selector position */
  position?: 'start' | 'end';
  /** Select all option */
  selectAll?: boolean;
}

/**
 * Modal component props
 */
export interface ModalProps extends BaseComponentProps {
  /** Modal open state */
  open: boolean;
  /** Close handler */
  onClose?: () => void;
  /** Modal title */
  title?: string;
  /** Modal size */
  size?: ModalSize;
  /** Close on backdrop click */
  closeOnBackdrop?: boolean;
  /** Close on escape key */
  closeOnEscape?: boolean;
  /** Modal footer */
  footer?: ReactNode;
  /** Full screen */
  fullScreen?: boolean;
}

/**
 * Card component props
 */
export interface CardProps extends BaseComponentProps {
  /** Card title */
  title?: string;
  /** Card subtitle */
  subtitle?: string;
  /** Card actions */
  actions?: ReactNode;
  /** Card variant */
  variant?: CardVariant;
  /** Hover effect */
  hoverable?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Card image */
  image?: string | ReactNode;
  /** Card badge */
  badge?: ReactNode;
}

/**
 * Form component props
 */
export interface FormProps extends BaseComponentProps {
  /** Form submit handler */
  onSubmit?: (data: any) => void;
  /** Form validation */
  validation?: FormValidation;
  /** Initial values */
  initialValues?: Record<string, any>;
  /** Form disabled state */
  disabled?: boolean;
  /** Reset form function */
  onReset?: () => void;
  /** Form change handler */
  onChange?: (values: Record<string, any>) => void;
}

/**
 * Form validation configuration
 */
export interface FormValidation {
  /** Validation rules */
  rules: Record<string, ValidationRule[]>;
  /** Validation trigger */
  trigger?: 'onChange' | 'onBlur' | 'onSubmit';
  /** Custom validation messages */
  messages?: Record<string, string>;
}

/**
 * Form validation rule
 */
export interface ValidationRule {
  /** Rule type */
  type: ValidationType;
  /** Rule value */
  value?: any;
  /** Custom validation function */
  validator?: (value: any) => boolean | string;
  /** Error message */
  message?: string;
}

/**
 * Tabs component props
 */
export interface TabsProps extends BaseComponentProps {
  /** Tab items */
  tabs: TabItem[];
  /** Active tab */
  activeTab: string;
  /** Tab change handler */
  onChange?: (tabId: string) => void;
  /** Tab orientation */
  orientation?: 'horizontal' | 'vertical';
  /** Tab variant */
  variant?: TabVariant;
}

/**
 * Tab item
 */
export interface TabItem {
  /** Tab ID */
  id: string;
  /** Tab label */
  label: string;
  /** Tab icon */
  icon?: ReactNode;
  /** Tab content */
  content: ReactNode;
  /** Tab disabled */
  disabled?: boolean;
  /** Tab badge */
  badge?: ReactNode;
}

/**
 * Notification component props
 */
export interface NotificationProps extends BaseComponentProps {
  /** Notification type */
  type: NotificationType;
  /** Notification message */
  message: string;
  /** Notification title */
  title?: string;
  /** Auto dismiss */
  autoDismiss?: boolean;
  /** Dismiss timeout */
  timeout?: number;
  /** Close handler */
  onClose?: () => void;
  /** Action button */
  action?: NotificationAction;
  /** Notification position */
  position?: NotificationPosition;
}

/**
 * Notification action
 */
export interface NotificationAction {
  /** Action label */
  label: string;
  /** Action handler */
  handler: () => void;
}

/**
 * Tooltip component props
 */
export interface TooltipProps extends BaseComponentProps {
  /** Tooltip content */
  content: ReactNode;
  /** Tooltip placement */
  placement?: TooltipPlacement;
  /** Tooltip trigger */
  trigger?: TooltipTrigger;
  /** Tooltip delay */
  delay?: number;
  /** Tooltip arrow */
  arrow?: boolean;
}

/**
 * Breadcrumb component props
 */
export interface BreadcrumbProps extends BaseComponentProps {
  /** Breadcrumb items */
  items: BreadcrumbItem[];
  /** Separator */
  separator?: ReactNode;
  /** Max items to show */
  maxItems?: number;
}

/**
 * Breadcrumb item
 */
export interface BreadcrumbItem {
  /** Item label */
  label: string;
  /** Item href */
  href?: string;
  /** Item click handler */
  onClick?: () => void;
  /** Current item */
  current?: boolean;
}

/**
 * Component variants and enums
 */

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'warning' | 'success' | 'ghost' | 'link';

export type ButtonSize = 'small' | 'medium' | 'large';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'date' | 'time';

export type TableVariant = 'default' | 'striped' | 'bordered' | 'borderless';

export type ModalSize = 'small' | 'medium' | 'large' | 'extra-large';

export type CardVariant = 'default' | 'outlined' | 'elevated' | 'filled';

export type ValidationType = 'required' | 'email' | 'min' | 'max' | 'pattern' | 'custom';

export type TabVariant = 'default' | 'pills' | 'underline';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export type NotificationPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';

export type TooltipTrigger = 'hover' | 'click' | 'focus' | 'manual';

/**
 * Layout component props
 */
export interface LayoutProps extends BaseComponentProps {
  /** Header component */
  header?: ReactNode;
  /** Sidebar component */
  sidebar?: ReactNode;
  /** Footer component */
  footer?: ReactNode;
  /** Main content */
  main: ReactNode;
  /** Layout variant */
  variant?: LayoutVariant;
  /** Sidebar collapsed */
  sidebarCollapsed?: boolean;
  /** Sidebar toggle handler */
  onSidebarToggle?: () => void;
}

export type LayoutVariant = 'default' | 'dashboard' | 'centered' | 'full-width';