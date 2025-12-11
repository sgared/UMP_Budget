/**
 * Government entity types for the budget transparency platform
 * Defines structures for different levels of government entities
 */

/**
 * Base interface for all government entities
 */
export interface BaseGovernmentEntity {
  /** Unique identifier for the government entity */
  id: string;
  /** Official name of the government entity */
  name: string;
  /** Entity type (federal, state, county, city, township) */
  type: GovernmentType;
  /** Geographic code (FIPS, postal codes, etc.) */
  code: string;
  /** Physical address of the government entity */
  address?: Address;
  /** Contact information */
  contact?: ContactInfo;
  /** Population served by this entity */
  population?: number;
  /** Area covered in square miles */
  area?: number;
  /** Administrative status (active, inactive, merged, etc.) */
  status: EntityStatus;
  /** Timestamps for creation and updates */
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Federal government entity
 */
export interface FederalEntity extends BaseGovernmentEntity {
  type: 'federal';
  /** Federal agency code */
  agencyCode: string;
  /** Bureau or sub-agency */
  bureau?: string;
  /** Congressional district coverage */
  congressionalDistricts?: string[];
}

/**
 * State government entity
 */
export interface StateEntity extends BaseGovernmentEntity {
  type: 'state';
  /** Two-letter state code */
  stateCode: string;
  /** State FIPS code */
  fipsCode: string;
  /** Capital city */
  capital: string;
  /** Governor information */
  governor?: OfficialInfo;
  /** Legislature information */
  legislature?: LegislatureInfo;
}

/**
 * County government entity
 */
export interface CountyEntity extends BaseGovernmentEntity {
  type: 'county';
  /** Parent state entity ID */
  stateId: string;
  /** County FIPS code */
  fipsCode: string;
  /** County seat */
  countySeat: string;
  /** County commissioner/supervisor information */
  commissioners?: OfficialInfo[];
}

/**
 * City government entity
 */
export interface CityEntity extends BaseGovernmentEntity {
  type: 'city';
  /** Parent state entity ID */
  stateId: string;
  /** Parent county entity ID */
  countyId: string;
  /** City classification (e.g., metropolitan, small town) */
  classification: CityClassification;
  /** Incorporation date */
  incorporatedDate?: Date;
  /** Mayor information */
  mayor?: OfficialInfo;
  /** City council information */
  cityCouncil?: OfficialInfo[];
}

/**
 * Township government entity
 */
export interface TownshipEntity extends BaseGovernmentEntity {
  type: 'township';
  /** Parent state entity ID */
  stateId: string;
  /** Parent county entity ID */
  countyId: string;
  /** Township type (e.g., civil, survey) */
  townshipType: TownshipType;
  /** Township supervisor/trustee information */
  supervisor?: OfficialInfo;
}

/**
 * Address information
 */
export interface Address {
  /** Street address */
  street: string;
  /** City */
  city: string;
  /** State or province */
  state: string;
  /** ZIP/postal code */
  zipCode: string;
  /** Country */
  country: string;
  /** Additional address details */
  suite?: string;
}

/**
 * Contact information
 */
export interface ContactInfo {
  /** Primary phone number */
  phone?: string;
  /** Primary email address */
  email?: string;
  /** Official website URL */
  website?: string;
  /** Social media handles */
  socialMedia?: SocialMediaLinks;
  /** Office hours */
  officeHours?: OfficeHours;
}

/**
 * Social media links
 */
export interface SocialMediaLinks {
  twitter?: string;
  facebook?: string;
  linkedin?: string;
  youtube?: string;
  instagram?: string;
}

/**
 * Office hours information
 */
export interface OfficeHours {
  /** Standard business hours */
  standard: string;
  /** Special hours or exceptions */
  exceptions?: string[];
  /** Holiday schedule */
  holidays?: string;
}

/**
 * Official/elected representative information
 */
export interface OfficialInfo {
  /** Official's full name */
  name: string;
  /** Position/title */
  title: string;
  /** Political party affiliation */
  party?: string;
  /** Term start date */
  termStart: Date;
  /** Term end date */
  termEnd: Date;
  /** Contact information */
  contact?: ContactInfo;
  /** Biography or description */
  bio?: string;
}

/**
 * Legislature information for state entities
 */
export interface LegislatureInfo {
  /** Upper chamber (Senate) information */
  upperChamber: ChamberInfo;
  /** Lower chamber (House/Assembly) information */
  lowerChamber: ChamberInfo;
  /** Session information */
  currentSession?: SessionInfo;
}

/**
 * Legislative chamber information
 */
export interface ChamberInfo {
  /** Chamber name */
  name: string;
  /** Number of seats */
  seats: number;
  /** Current composition by party */
  composition: PartyComposition[];
  /** Leadership positions */
  leadership: OfficialInfo[];
}

/**
 * Party composition in legislature
 */
export interface PartyComposition {
  /** Party name */
  party: string;
  /** Number of seats held */
  seats: number;
  /** Percentage of total seats */
  percentage: number;
}

/**
 * Legislative session information
 */
export interface SessionInfo {
  /** Session name/number */
  name: string;
  /** Session start date */
  startDate: Date;
  /** Session end date */
  endDate: Date;
  /** Session type (regular, special, etc.) */
  type: SessionType;
}

/**
 * Government entity types
 */
export type GovernmentType = 'federal' | 'state' | 'county' | 'city' | 'township';

/**
 * Entity status types
 */
export type EntityStatus = 'active' | 'inactive' | 'merged' | 'dissolved' | 'pending';

/**
 * City classification types
 */
export type CityClassification = 
  | 'metropolitan' 
  | 'suburban' 
  | 'small_town' 
  | 'rural' 
  | 'unincorporated';

/**
 * Township type classifications
 */
export type TownshipType = 'civil' | 'survey' | 'administrative' | 'municipal';

/**
 * Legislative session types
 */
export type SessionType = 'regular' | 'special' | 'extraordinary' | 'veto';

/**
 * Union type for all government entities
 */
export type GovernmentEntity = 
  | FederalEntity 
  | StateEntity 
  | CountyEntity 
  | CityEntity 
  | TownshipEntity;