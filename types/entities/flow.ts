/**
 * Financial flow types for tracking money movement between government entities
 * Includes federal-to-state, state-to-local, and inter-governmental transfers
 */

import { GovernmentType } from './government';

/**
 * Financial flow between government entities
 */
export interface FinancialFlow {
  /** Unique identifier for the financial flow */
  id: string;
  /** Source entity ID */
  sourceEntityId: string;
  /** Source entity type */
  sourceEntityType: GovernmentType;
  /** Destination entity ID */
  destinationEntityId: string;
  /** Destination entity type */
  destinationEntityType: GovernmentType;
  /** Flow type */
  flowType: FlowType;
  /** Transfer amount */
  amount: number;
  /** Transfer purpose */
  purpose: string;
  /** Transfer date */
  transferDate: Date;
  /** Fiscal year */
  fiscalYear: number;
  /** Program or grant information */
  program?: ProgramInfo;
  /** Conditions or restrictions */
  conditions?: FlowCondition[];
  /** Transfer method */
  transferMethod: TransferMethod;
  /** Status of the transfer */
  status: FlowStatus;
  /** Tracking information */
  tracking: FlowTracking;
  /** Timestamps */
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Program information for financial flows
 */
export interface ProgramInfo {
  /** Program identifier */
  id: string;
  /** Program name */
  name: string;
  /** Program code */
  code: string;
  /** Program category */
  category: ProgramCategory;
  /** Program description */
  description?: string;
  /** Authorizing legislation */
  authorizingLegislation?: string;
  /** Program administrator */
  administrator?: string;
  /** Program website */
  website?: string;
}

/**
 * Conditions attached to financial flows
 */
export interface FlowCondition {
  /** Condition identifier */
  id: string;
  /** Condition type */
  type: ConditionType;
  /** Condition description */
  description: string;
  /** Compliance requirements */
  requirements?: string[];
  /** Deadline for compliance */
  deadline?: Date;
  /** Penalty for non-compliance */
  penalty?: string;
}

/**
 * Flow tracking information
 */
export interface FlowTracking {
  /** Transaction reference number */
  referenceNumber: string;
  /** Processing steps */
  steps: TrackingStep[];
  /** Current status */
  currentStep: string;
  /** Estimated completion date */
  estimatedCompletion?: Date;
  /** Actual completion date */
  actualCompletion?: Date;
  /** Processing notes */
  notes?: string[];
}

/**
 * Individual tracking step
 */
export interface TrackingStep {
  /** Step identifier */
  id: string;
  /** Step name */
  name: string;
  /** Step status */
  status: StepStatus;
  /** Step start date */
  startDate: Date;
  /** Step completion date */
  completionDate?: Date;
  /** Responsible party */
  responsibleParty: string;
  /** Step notes */
  notes?: string;
}

/**
 * Federal grant information
 */
export interface FederalGrant {
  /** Grant identifier */
  id: string;
  /** Grant title */
  title: string;
  /** Federal agency providing the grant */
  agency: string;
  /** CFDA (Catalog of Federal Domestic Assistance) number */
  cfdaNumber?: string;
  /** Grant amount */
  amount: number;
  /** Grant period start */
  periodStart: Date;
  /** Grant period end */
  periodEnd: Date;
  /** Grant type */
  type: GrantType;
  /** Recipient entity ID */
  recipientEntityId: string;
  /** Grant purpose */
  purpose: string;
  /** Performance metrics */
  metrics?: PerformanceMetric[];
  /** Reporting requirements */
  reportingRequirements?: ReportingRequirement[];
  /** Status */
  status: GrantStatus;
}

/**
 * Performance metrics for grants
 */
export interface PerformanceMetric {
  /** Metric identifier */
  id: string;
  /** Metric name */
  name: string;
  /** Target value */
  target: number;
  /** Actual value */
  actual?: number;
  /** Measurement unit */
  unit: string;
  /** Measurement period */
  period: string;
  /** Status */
  status: MetricStatus;
}

/**
 * Reporting requirements for grants
 */
export interface ReportingRequirement {
  /** Requirement identifier */
  id: string;
  /** Report type */
  type: ReportType;
  /** Frequency */
  frequency: ReportFrequency;
  /** Due date */
  dueDate: Date;
  /** Submission status */
  submitted: boolean;
  /** Submission date */
  submissionDate?: Date;
  /** Report format */
  format: string;
  /** Template or guidelines */
  template?: string;
}

/**
 * Inter-governmental transfer
 */
export interface InterGovernmentalTransfer {
  /** Transfer identifier */
  id: string;
  /** Transfer type */
  type: TransferType;
  /** Participating entities */
  entities: TransferParticipant[];
  /** Transfer amount */
  amount: number;
  /** Transfer purpose */
  purpose: string;
  /** Agreement details */
  agreement?: TransferAgreement;
  /** Transfer date */
  date: Date;
  /** Fiscal impact analysis */
  fiscalImpact?: FiscalImpact[];
  /** Status */
  status: TransferStatus;
}

/**
 * Transfer participant information
 */
export interface TransferParticipant {
  /** Entity ID */
  entityId: string;
  /** Entity type */
  entityType: GovernmentType;
  /** Participant role */
  role: ParticipantRole;
  /** Amount contributed or received */
  amount: number;
  /** Share percentage */
  sharePercentage: number;
}

/**
 * Transfer agreement details
 */
export interface TransferAgreement {
  /** Agreement identifier */
  id: string;
  /** Agreement title */
  title: string;
  /** Agreement type */
  type: string;
  /** Effective date */
  effectiveDate: Date;
  /** Expiration date */
  expirationDate?: Date;
  /** Terms and conditions */
  terms: string[];
  /** Renewal provisions */
  renewalProvisions?: string;
  /** Document URL */
  documentUrl?: string;
}

/**
 * Fiscal impact analysis
 */
export interface FiscalImpact {
  /** Entity affected */
  entityId: string;
  /** Impact type */
  impactType: ImpactType;
  /** Impact amount */
  amount: number;
  /** Impact description */
  description: string;
  /** Timeline */
  timeline: string;
  /** Offsetting measures */
  offsettingMeasures?: string[];
}

/**
 * Flow types
 */
export type FlowType = 
  | 'federal_to_state' 
  | 'federal_to_local' 
  | 'state_to_local' 
  | 'local_to_local' 
  | 'special_district' 
  | 'revenue_sharing';

/**
 * Program categories
 */
export type ProgramCategory = 
  | 'education' 
  | 'healthcare' 
  | 'infrastructure' 
  | 'public_safety' 
  | 'social_services' 
  | 'environment' 
  | 'economic_development' 
  | 'housing' 
  | 'transportation' 
  | 'other';

/**
 * Condition types
 */
export type ConditionType = 
  | 'matching_funds' 
  | 'performance_target' 
  | 'reporting' 
  | 'audit' 
  | 'compliance' 
  | 'maintenance_of_effort' 
  | 'use_restriction';

/**
 * Transfer methods
 */
export type TransferMethod = 
  | 'direct_payment' 
  | 'wire_transfer' 
  | 'check' 
  | 'electronic_transfer' 
  | 'offset' 
  | 'voucher';

/**
 * Flow status
 */
export type FlowStatus = 
  | 'pending' 
  | 'approved' 
  | 'in_transit' 
  | 'completed' 
  | 'cancelled' 
  | 'on_hold' 
  | 'rejected';

/**
 * Step status
 */
export type StepStatus = 'pending' | 'in_progress' | 'completed' | 'failed' | 'skipped';

/**
 * Grant types
 */
export type GrantType = 
  | 'formula' 
  | 'project' 
  | 'block' 
  | 'categorical' 
  | 'discretionary' 
  | 'entitlement';

/**
 * Grant status
 */
export type GrantStatus = 
  | 'announced' 
  | 'open' 
  | 'awarded' 
  | 'active' 
  | 'closed' 
  | 'terminated';

/**
 * Metric status
 */
export type MetricStatus = 'on_track' | 'at_risk' | 'behind' | 'exceeded' | 'not_started';

/**
 * Report types
 */
export type ReportType = 
  | 'financial' 
  | 'performance' 
  | 'compliance' 
  | 'progress' 
  | 'final' 
  | 'audit';

/**
 * Report frequency
 */
export type ReportFrequency = 
  | 'monthly' 
  | 'quarterly' 
  | 'semi_annual' 
  | 'annual' 
  | 'as_needed' 
  | 'milestone';

/**
 * Transfer types
 */
export type TransferType = 
  | 'cost_sharing' 
  | 'revenue_sharing' 
  | 'service_agreement' 
  | 'joint_venture' 
  | 'reimbursement' 
  | 'loan';

/**
 * Participant roles
 */
export type ParticipantRole = 'payer' | 'recipient' | 'coordinator' | 'observer';

/**
 * Transfer status
 */
export type TransferStatus = 
  | 'proposed' 
  | 'negotiating' 
  | 'agreed' 
  | 'executed' 
  | 'completed' 
  | 'terminated';

/**
 * Impact types
 */
export type ImpactType = 'revenue_increase' | 'revenue_decrease' | 'cost_increase' | 'cost_decrease';