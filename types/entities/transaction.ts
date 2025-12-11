/**
 * Transaction and revenue type definitions for financial operations
 * Covers individual transactions, revenue collection, and payment processing
 */

import { GovernmentType } from './government';

/**
 * Individual financial transaction
 */
export interface Transaction {
  /** Unique transaction identifier */
  id: string;
  /** Transaction reference number */
  referenceNumber: string;
  /** Entity that initiated the transaction */
  entityId: string;
  /** Entity type */
  entityType: GovernmentType;
  /** Transaction type */
  type: TransactionType;
  /** Transaction category */
  category: TransactionCategory;
  /** Transaction amount */
  amount: number;
  /** Transaction date */
  date: Date;
  /** Transaction description */
  description: string;
  /** Account or fund affected */
  account: AccountInfo;
  /** Vendor or payee information */
  vendor?: VendorInfo;
  /** Payment method used */
  paymentMethod: PaymentMethod;
  /** Transaction status */
  status: TransactionStatus;
  /** Authorization information */
  authorization: AuthorizationInfo;
  /** Associated budget line item */
  budgetLineItemId?: string;
  /** Associated purchase order */
  purchaseOrderId?: string;
  /** Transaction metadata */
  metadata: TransactionMetadata;
  /** Timestamps */
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Account information for transactions
 */
export interface AccountInfo {
  /** Account identifier */
  id: string;
  /** Account number */
  accountNumber: string;
  /** Account name */
  name: string;
  /** Account type */
  type: AccountType;
  /** Fund or department */
  fund?: string;
  /** Chart of accounts code */
  chartOfAccountsCode?: string;
}

/**
 * Vendor information
 */
export interface VendorInfo {
  /** Vendor identifier */
  id: string;
  /** Vendor name */
  name: string;
  /** Vendor type */
  type: VendorType;
  /** Tax identification number */
  taxId?: string;
  /** Vendor contact information */
  contact: VendorContact;
  /** Vendor status */
  status: VendorStatus;
  /** Registration date */
  registrationDate: Date;
}

/**
 * Vendor contact information
 */
export interface VendorContact {
  /** Primary contact name */
  contactName: string;
  /** Email address */
  email: string;
  /** Phone number */
  phone: string;
  /** Mailing address */
  address: VendorAddress;
  /** Website */
  website?: string;
}

/**
 * Vendor address
 */
export interface VendorAddress {
  /** Street address */
  street: string;
  /** City */
  city: string;
  /** State/province */
  state: string;
  /** ZIP/postal code */
  zipCode: string;
  /** Country */
  country: string;
}

/**
 * Authorization information for transactions
 */
export interface AuthorizationInfo {
  /** Authorizing official */
  authorizedBy: string;
  /** Authorization date */
  authorizationDate: Date;
  /** Authorization method */
  method: AuthorizationMethod;
  /** Authorization reference */
  reference?: string;
  /** Approval workflow steps */
  approvalSteps?: ApprovalStep[];
}

/**
 * Approval workflow step
 */
export interface ApprovalStep {
  /** Step identifier */
  id: string;
  /** Step name */
  name: string;
  /** Approver */
  approver: string;
  /** Approval date */
  approvalDate?: Date;
  /** Step status */
  status: ApprovalStatus;
  /** Comments */
  comments?: string;
}

/**
 * Transaction metadata
 */
export interface TransactionMetadata {
  /** Source document type */
  sourceDocumentType?: string;
  /** Source document reference */
  sourceDocumentRef?: string;
  /** Processing batch */
  batchId?: string;
  /** External system reference */
  externalReference?: string;
  /** Tax information */
  taxInfo?: TaxInfo;
  /** Audit trail */
  auditTrail: AuditEntry[];
}

/**
 * Tax information for transactions
 */
export interface TaxInfo {
  /** Tax amount */
  taxAmount: number;
  /** Tax rate */
  taxRate: number;
  /** Tax type */
  taxType: string;
  /** Tax exemption status */
  exemptionStatus?: string;
  /** Tax jurisdiction */
  jurisdiction: string;
}

/**
 * Audit trail entry
 */
export interface AuditEntry {
  /** Entry timestamp */
  timestamp: Date;
  /** User who made the change */
  user: string;
  /** Action performed */
  action: AuditAction;
  /** Previous values */
  previousValues?: Record<string, any>;
  /** New values */
  newValues?: Record<string, any>;
  /** IP address */
  ipAddress?: string;
  /** User agent */
  userAgent?: string;
}

/**
 * Revenue collection record
 */
export interface RevenueCollection {
  /** Collection identifier */
  id: string;
  /** Entity collecting revenue */
  entityId: string;
  /** Entity type */
  entityType: GovernmentType;
  /** Revenue source */
  source: RevenueSource;
  /** Collection amount */
  amount: number;
  /** Collection date */
  collectionDate: Date;
  /** Payment details */
  paymentDetails: PaymentDetails;
  /** Payer information */
  payer?: PayerInfo;
  /** Associated permit or license */
  permitId?: string;
  /** Collection method */
  method: CollectionMethod;
  /** Deposit information */
  deposit: DepositInfo;
  /** Status */
  status: CollectionStatus;
}

/**
 * Revenue source details
 */
export interface RevenueSource {
  /** Source identifier */
  id: string;
  /** Source name */
  name: string;
  /** Source category */
  category: RevenueCategory;
  /** Rate or fee amount */
  rate: number;
  /** Rate type */
  rateType: RateType;
  /** Assessment basis */
  assessmentBasis?: string;
}

/**
 * Payment details
 */
export interface PaymentDetails {
  /** Payment method */
  method: PaymentMethod;
  /** Payment reference */
  reference: string;
  /** Credit card information (if applicable) */
  cardInfo?: CardInfo;
  /** Bank information (if applicable) */
  bankInfo?: BankInfo;
  /** Processing fee */
  processingFee?: number;
}

/**
 * Credit card information (PCI-compliant)
 */
export interface CardInfo {
  /** Last 4 digits of card */
  lastFourDigits: string;
  /** Card brand */
  brand: string;
  /** Authorization code */
  authorizationCode: string;
  /** Transaction ID from processor */
  processorTransactionId: string;
}

/**
 * Bank information
 */
export interface BankInfo {
  /** Bank name */
  bankName: string;
  /** Routing number (masked) */
  routingNumber: string;
  /** Account number (masked) */
  accountNumber: string;
  /** Check number */
  checkNumber?: string;
}

/**
 * Payer information
 */
export interface PayerInfo {
  /** Payer identifier */
  id?: string;
  /** Payer name */
  name: string;
  /** Payer type */
  type: PayerType;
  /** Contact information */
  contact?: PayerContact;
  /** Tax identification */
  taxId?: string;
}

/**
 * Payer contact information
 */
export interface PayerContact {
  /** Email address */
  email?: string;
  /** Phone number */
  phone?: string;
  /** Mailing address */
  address?: VendorAddress;
}

/**
 * Deposit information
 */
export interface DepositInfo {
  /** Deposit identifier */
  id: string;
  /** Deposit date */
  depositDate: Date;
  /** Bank account */
  bankAccount: string;
  /** Deposit slip number */
  depositSlipNumber: string;
  /** Total deposit amount */
  totalAmount: number;
  /** Deposit status */
  status: DepositStatus;
}

/**
 * Purchase order information
 */
export interface PurchaseOrder {
  /** Purchase order identifier */
  id: string;
  /** Purchase order number */
  number: string;
  /** Requesting entity */
  entityId: string;
  /** Vendor information */
  vendor: VendorInfo;
  /** Order date */
  orderDate: Date;
  /** Required delivery date */
  requiredDate?: Date;
  /** Line items */
  lineItems: PurchaseOrderLineItem[];
  /** Total amount */
  totalAmount: number;
  /** Terms and conditions */
  terms?: string;
  /** Delivery instructions */
  deliveryInstructions?: string;
  /** Status */
  status: PurchaseOrderStatus;
  /** Associated budget line item */
  budgetLineItemId?: string;
}

/**
 * Purchase order line item
 */
export interface PurchaseOrderLineItem {
  /** Line item identifier */
  id: string;
  /** Item description */
  description: string;
  /** Quantity ordered */
  quantity: number;
  /** Unit price */
  unitPrice: number;
  /** Total line amount */
  totalAmount: number;
  /** Unit of measurement */
  unitOfMeasure: string;
  /** Item category */
  category?: string;
  /** Specifications */
  specifications?: string;
}

/**
 * Transaction types
 */
export type TransactionType = 
  | 'payment' 
  | 'receipt' 
  | 'transfer' 
  | 'adjustment' 
  | 'refund' 
  | 'reversal';

/**
 * Transaction categories
 */
export type TransactionCategory = 
  | 'operating' 
  | 'capital' 
  | 'debt_service' 
  | 'personnel' 
  | 'utilities' 
  | 'supplies' 
  | 'services' 
  | 'equipment';

/**
 * Account types
 */
export type AccountType = 
  | 'general_fund' 
  | 'special_fund' 
  | 'capital_fund' 
  | 'debt_service' 
  | 'enterprise' 
  | 'trust';

/**
 * Vendor types
 */
export type VendorType = 
  | 'corporation' 
  | 'llc' 
  | 'partnership' 
  | 'sole_proprietorship' 
  | 'nonprofit' 
  | 'government';

/**
 * Vendor status
 */
export type VendorStatus = 'active' | 'inactive' | 'suspended' | 'debarred' | 'pending';

/**
 * Payment methods
 */
export type PaymentMethod = 
  | 'ach' 
  | 'wire' 
  | 'check' 
  | 'credit_card' 
  | 'cash' 
  | 'electronic';

/**
 * Transaction status
 */
export type TransactionStatus = 
  | 'pending' 
  | 'authorized' 
  | 'processing' 
  | 'completed' 
  | 'failed' 
  | 'cancelled' 
  | 'reversed';

/**
 * Authorization methods
 */
export type AuthorizationMethod = 
  | 'electronic' 
  | 'manual' 
  | 'automatic' 
  | 'delegated' 
  | 'emergency';

/**
 * Approval status
 */
export type ApprovalStatus = 'pending' | 'approved' | 'denied' | 'withdrawn';

/**
 * Audit actions
 */
export type AuditAction = 
  | 'create' 
  | 'update' 
  | 'delete' 
  | 'approve' 
  | 'reject' 
  | 'view' 
  | 'export';

/**
 * Revenue categories
 */
export type RevenueCategory = 
  | 'property_tax' 
  | 'sales_tax' 
  | 'income_tax' 
  | 'license_fee' 
  | 'permit_fee' 
  | 'fine' 
  | 'grant' 
  | 'investment' 
  | 'other';

/**
 * Rate types
 */
export type RateType = 'fixed' | 'percentage' | 'tiered' | 'variable';

/**
 * Collection methods
 */
export type CollectionMethod = 
  | 'online' 
  | 'in_person' 
  | 'mail' 
  | 'automatic' 
  | 'third_party';

/**
 * Collection status
 */
export type CollectionStatus = 
  | 'collected' 
  | 'pending' 
  | 'failed' 
  | 'refunded' 
  | 'disputed';

/**
 * Payer types
 */
export type PayerType = 'individual' | 'business' | 'nonprofit' | 'government';

/**
 * Deposit status
 */
export type DepositStatus = 'pending' | 'deposited' | 'cleared' | 'returned';

/**
 * Purchase order status
 */
export type PurchaseOrderStatus = 
  | 'draft' 
  | 'pending_approval' 
  | 'approved' 
  | 'issued' 
  | 'partially_received' 
  | 'completed' 
  | 'cancelled';