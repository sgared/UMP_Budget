/**
 * Form types and validation structures for user input handling
 * Includes form schemas, validation rules, and form state management
 */

import { ReactNode } from 'react';

/**
 * Base form props
 */
export interface BaseFormProps {
  /** Form schema */
  schema: FormSchema;
  /** Initial values */
  initialValues?: Record<string, any>;
  /** Form submission handler */
  onSubmit: (values: FormValues) => void | Promise<void>;
  /** Form validation handler */
  onValidate?: (values: FormValues) => FormErrors;
  /** Form change handler */
  onChange?: (values: FormValues, field?: string) => void;
  /** Form disabled state */
  disabled?: boolean;
  /** Form loading state */
  loading?: boolean;
  /** Form error state */
  error?: string;
  /** Form success message */
  success?: string;
}

/**
 * Form schema definition
 */
export interface FormSchema {
  /** Form fields */
  fields: Record<string, FormField>;
  /** Form sections */
  sections?: FormSection[];
  /** Form layout */
  layout?: FormLayout;
  /** Form validation rules */
  validation?: FormValidationSchema;
  /** Form settings */
  settings?: FormSettings;
}

/**
 * Form field definition
 */
export interface FormField {
  /** Field type */
  type: FormFieldType;
  /** Field label */
  label: string;
  /** Field placeholder */
  placeholder?: string;
  /** Field description */
  description?: string;
  /** Field required */
  required?: boolean;
  /** Field disabled */
  disabled?: boolean;
  /** Field hidden */
  hidden?: boolean;
  /** Field options (for select, radio, checkbox) */
  options?: FormFieldOption[];
  /** Field validation rules */
  validation?: FieldValidationRule[];
  /** Field props (for custom components) */
  props?: Record<string, any>;
  /** Field dependencies */
  dependencies?: FormFieldDependency[];
  /** Field default value */
  defaultValue?: any;
  /** Field group */
  group?: string;
  /** Field order */
  order?: number;
}

/**
 * Form field option
 */
export interface FormFieldOption {
  /** Option value */
  value: any;
  /** Option label */
  label: string;
  /** Option description */
  description?: string;
  /** Option disabled */
  disabled?: boolean;
  /** Option group */
  group?: string;
  /** Option icon */
  icon?: ReactNode;
}

/**
 * Form field dependency
 */
export interface FormFieldDependency {
  /** Dependent field */
  field: string;
  /** Dependency condition */
  condition: DependencyCondition;
  /** Dependency action */
  action: DependencyAction;
}

/**
 * Dependency condition
 */
export interface DependencyCondition {
  /** Condition operator */
  operator: DependencyOperator;
  /** Condition value */
  value: any;
}

/**
 * Form section
 */
export interface FormSection {
  /** Section ID */
  id: string;
  /** Section title */
  title: string;
  /** Section description */
  description?: string;
  /** Section fields */
  fields: string[];
  /** Section collapsed */
  collapsed?: boolean;
  /** Section conditional */
  conditional?: SectionConditional;
  /** Section order */
  order?: number;
}

/**
 * Section conditional
 */
export interface SectionConditional {
  /** Condition field */
  field: string;
  /** Condition operator */
  operator: ConditionalOperator;
  /** Condition value */
  value: any;
}

/**
 * Form layout configuration
 */
export interface FormLayout {
  /** Layout type */
  type: FormLayoutType;
  /** Columns (for grid layout) */
  columns?: number;
  /** Spacing */
  spacing?: FormSpacing;
  /** Responsive breakpoints */
  breakpoints?: FormBreakpoints;
}

/**
 * Form breakpoints
 */
export interface FormBreakpoints {
  /** Small screens */
  sm?: FormLayoutConfig;
  /** Medium screens */
  md?: FormLayoutConfig;
  /** Large screens */
  lg?: FormLayoutConfig;
  /** Extra large screens */
  xl?: FormLayoutConfig;
}

/**
 * Form layout config
 */
export interface FormLayoutConfig {
  /** Columns */
  columns?: number;
  /** Field spans */
  spans?: Record<string, number>;
}

/**
 * Form validation schema
 */
export interface FormValidationSchema {
  /** Global validation rules */
  global?: GlobalValidationRule[];
  /** Field validation rules */
  fields?: Record<string, FieldValidationRule[]>;
  /** Cross-field validation */
  crossField?: CrossFieldValidationRule[];
  /** Validation messages */
  messages?: Record<string, string>;
}

/**
 * Field validation rule
 */
export interface FieldValidationRule {
  /** Rule type */
  type: FieldValidationType;
  /** Rule value */
  value?: any;
  /** Rule message */
  message?: string;
  /** Custom validator */
  validator?: FieldValidator;
  /** Rule condition */
  condition?: ValidationCondition;
}

/**
 * Global validation rule
 */
export interface GlobalValidationRule {
  /** Rule name */
  name: string;
  /** Rule validator */
  validator: GlobalValidator;
  /** Rule message */
  message?: string;
}

/**
 * Cross-field validation rule
 */
export interface CrossFieldValidationRule {
  /** Rule name */
  name: string;
  /** Involved fields */
  fields: string[];
  /** Rule validator */
  validator: CrossFieldValidator;
  /** Rule message */
  message?: string;
}

/**
 * Validation condition
 */
export interface ValidationCondition {
  /** Condition field */
  field: string;
  /** Condition operator */
  operator: ConditionalOperator;
  /** Condition value */
  value: any;
}

/**
 * Form settings
 */
export interface FormSettings {
  /** Auto-save */
  autoSave?: AutoSaveSettings;
  /** Submit on enter */
  submitOnEnter?: boolean;
  /** Reset on submit */
  resetOnSubmit?: boolean;
  /** Validate on change */
  validateOnChange?: boolean;
  /** Validate on blur */
  validateOnBlur?: boolean;
  /** Show required indicators */
  showRequired?: boolean;
  /** Focus first error */
  focusFirstError?: boolean;
}

/**
 * Auto-save settings
 */
export interface AutoSaveSettings {
  /** Auto-save enabled */
  enabled: boolean;
  /** Save interval (ms) */
  interval: number;
  /** Save on field change */
  onFieldChange?: boolean;
  /** Save callback */
  onSave?: (values: FormValues) => void;
}

/**
 * Form values
 */
export type FormValues = Record<string, any>;

/**
 * Form errors
 */
export interface FormErrors {
  /** Field errors */
  fields?: Record<string, string | string[]>;
  /** Global errors */
  global?: string[];
  /** Form-level error */
  form?: string;
}

/**
 * Form state
 */
export interface FormState {
  /** Current values */
  values: FormValues;
  /** Form errors */
  errors: FormErrors;
  /** Field touched state */
  touched: Record<string, boolean>;
  /** Field dirty state */
  dirty: Record<string, boolean>;
  /** Form submitted */
  submitted: boolean;
  /** Form submitting */
  submitting: boolean;
  /** Form valid */
  valid: boolean;
  /** Form pristine */
  pristine: boolean;
}

/**
 * Form context
 */
export interface FormContext {
  /** Form state */
  state: FormState;
  /** Set field value */
  setValue: (field: string, value: any) => void;
  /** Set field error */
  setError: (field: string, error: string | string[]) => void;
  /** Clear field error */
  clearError: (field: string) => void;
  /** Set field touched */
  setTouched: (field: string, touched?: boolean) => void;
  /** Validate field */
  validateField: (field: string) => Promise<boolean>;
  /** Validate form */
  validateForm: () => Promise<boolean>;
  /** Submit form */
  submitForm: () => Promise<void>;
  /** Reset form */
  resetForm: () => void;
  /** Reset field */
  resetField: (field: string) => void;
}

/**
 * Field component props
 */
export interface FieldProps {
  /** Field name */
  name: string;
  /** Field value */
  value: any;
  /** Field error */
  error?: string | string[];
  /** Field touched */
  touched?: boolean;
  /** Field disabled */
  disabled?: boolean;
  /** Field required */
  required?: boolean;
  /** Change handler */
  onChange: (value: any) => void;
  /** Blur handler */
  onBlur: () => void;
  /** Focus handler */
  onFocus: () => void;
  /** Field metadata */
  field: FormField;
}

/**
 * Form wizard props
 */
export interface FormWizardProps extends BaseFormProps {
  /** Wizard steps */
  steps: WizardStep[];
  /** Current step */
  currentStep: number;
  /** Step change handler */
  onStepChange?: (step: number) => void;
  /** Allow step navigation */
  allowStepNavigation?: boolean;
  /** Show step indicator */
  showStepIndicator?: boolean;
}

/**
 * Wizard step
 */
export interface WizardStep {
  /** Step ID */
  id: string;
  /** Step title */
  title: string;
  /** Step description */
  description?: string;
  /** Step fields */
  fields: string[];
  /** Step optional */
  optional?: boolean;
  /** Step validation */
  validation?: StepValidation;
  /** Step component */
  component?: ReactNode;
}

/**
 * Step validation
 */
export interface StepValidation {
  /** Required fields */
  required?: string[];
  /** Custom validation */
  validator?: StepValidator;
}

/**
 * Type definitions
 */

export type FormFieldType = 
  | 'text'
  | 'email' 
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'textarea'
  | 'select'
  | 'multiselect'
  | 'radio'
  | 'checkbox'
  | 'switch'
  | 'date'
  | 'time'
  | 'datetime'
  | 'file'
  | 'image'
  | 'color'
  | 'range'
  | 'custom';

export type FormLayoutType = 'vertical' | 'horizontal' | 'grid' | 'inline';

export type FormSpacing = 'compact' | 'normal' | 'comfortable';

export type FieldValidationType = 
  | 'required'
  | 'email'
  | 'url'
  | 'phone'
  | 'min'
  | 'max'
  | 'minLength'
  | 'maxLength'
  | 'pattern'
  | 'custom';

export type DependencyOperator = 'equals' | 'not_equals' | 'in' | 'not_in' | 'greater_than' | 'less_than';

export type DependencyAction = 'show' | 'hide' | 'enable' | 'disable' | 'require' | 'optional';

export type ConditionalOperator = 'equals' | 'not_equals' | 'in' | 'not_in' | 'greater_than' | 'less_than' | 'contains' | 'empty' | 'not_empty';

/**
 * Validator function types
 */
export type FieldValidator = (value: any, field: FormField, values: FormValues) => boolean | string;

export type GlobalValidator = (values: FormValues) => boolean | string;

export type CrossFieldValidator = (values: FormValues, fields: string[]) => boolean | string;

export type StepValidator = (values: FormValues, step: WizardStep) => boolean | FormErrors;