export type PropertyCategory = "RESIDENTIAL" | "COMMERCIAL" | "AGRICULTURAL" | "MIXED_USE";

export type PropertyType =
  | "VILLA"
  | "APARTMENT"
  | "PALACE"
  | "FLOOR"
  | "GROUND_FLOOR"
  | "UPPER_FLOOR"
  | "STUDIO"
  | "PENTHOUSE"
  | "DUPLEX"
  | "TOWNHOUSE"
  | "BUILDING"
  | "CHALET"
  | "OFFICE"
  | "SHOP"
  | "WAREHOUSE"
  | "WORKSHOP"
  | "KIOSK"
  | "COMMERCIAL_BUILDING"
  | "COMMERCIAL_TOWER"
  | "COMMERCIAL_CENTER"
  | "HOTEL"
  | "EVENT_HALL"
  | "MIXED_BUILDING"
  | "MIXED_TOWER"
  | "MIXED_COMPLEX"
  | "LAND"
  | "FARM"
  | "AGRICULTURAL_LAND"
  | "COMMERCIAL"
  | string;

export type PropertyPurpose = "SALE" | "RENT" | "INVESTMENT";

export type PropertyStatus = "PUBLISHED" | "DRAFT" | "ARCHIVED" | "SOLD" | "RENTED";

export interface Property {
  id: string;
  code: string;
  licenseNumber?: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  fullDescription?: string;
  shortDescription?: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  currency?: string;
  category?: PropertyCategory | string;
  type: PropertyType;
  purpose: PropertyPurpose;
  country?: string;
  city: string;
  district: string;
  streetAddress?: string;
  locationDescription?: string;
  latitude?: number;
  longitude?: number;
  googleMapsUrl?: string;
  area: number;
  areaUnit?: string;
  bedrooms?: number;
  bathrooms?: number;
  livingRooms?: number;
  totalFloors?: number;
  yearBuilt?: number;
  featured?: boolean;
  status: PropertyStatus;
  images: string[];
  amenities: string[];
  virtualTourUrl?: string;
  mortgageEligible?: boolean;
  hasElectronicDeed?: boolean;
  finishingType?: string;
  parkingSpaces?: number;
  landClassification?: string;
  waterAvailability?: boolean;
  commercialCategory?: string;
  commercialSuitableActivity?: string;
  // SEO & Metadata
  seoTitle?: string;
  metaDescription?: string;
  slug?: string;
  createdAt?: string;
  updatedAt?: string;
}
