export interface PropertyTypeOption {
  value: string;
  label: string;
  labelEn: string;
  category: "RESIDENTIAL" | "COMMERCIAL" | "MIXED_USE" | "AGRICULTURAL";
}

export const RESIDENTIAL_PROPERTY_TYPES: PropertyTypeOption[] = [
  { value: "APARTMENT", label: "شقة", labelEn: "Apartment", category: "RESIDENTIAL" },
  { value: "VILLA", label: "فيلا", labelEn: "Villa", category: "RESIDENTIAL" },
  { value: "PALACE", label: "قصر", labelEn: "Palace", category: "RESIDENTIAL" },
  { value: "FLOOR", label: "دور مستقل", labelEn: "Independent Floor", category: "RESIDENTIAL" },
  { value: "GROUND_FLOOR", label: "دور أرضي", labelEn: "Ground Floor", category: "RESIDENTIAL" },
  { value: "UPPER_FLOOR", label: "دور علوي", labelEn: "Upper Floor", category: "RESIDENTIAL" },
  { value: "STUDIO", label: "غرفة / استوديو", labelEn: "Room / Studio", category: "RESIDENTIAL" },
  { value: "PENTHOUSE", label: "ملحق / روف", labelEn: "Penthouse / Annex", category: "RESIDENTIAL" },
  { value: "DUPLEX", label: "دوبلكس", labelEn: "Duplex", category: "RESIDENTIAL" },
  { value: "TOWNHOUSE", label: "تاون هاوس", labelEn: "Townhouse", category: "RESIDENTIAL" },
  { value: "BUILDING", label: "عمارة سكنية", labelEn: "Residential Building", category: "RESIDENTIAL" },
  { value: "CHALET", label: "شاليه / استراحة", labelEn: "Chalet / Rest House", category: "RESIDENTIAL" },
];

export const COMMERCIAL_PROPERTY_TYPES: PropertyTypeOption[] = [
  { value: "OFFICE", label: "مكتب / مكتب إداري", labelEn: "Office / Admin Office", category: "COMMERCIAL" },
  { value: "SHOP", label: "محل / معرض", labelEn: "Shop / Showroom", category: "COMMERCIAL" },
  { value: "WAREHOUSE", label: "مستودع / مخزن", labelEn: "Warehouse / Storage", category: "COMMERCIAL" },
  { value: "WORKSHOP", label: "ورشة / مصنع", labelEn: "Workshop / Factory", category: "COMMERCIAL" },
  { value: "KIOSK", label: "كشك / بوث / مساحة", labelEn: "Kiosk / Booth / Stall", category: "COMMERCIAL" },
  { value: "COMMERCIAL_BUILDING", label: "عمارة تجارية", labelEn: "Commercial Building", category: "COMMERCIAL" },
  { value: "COMMERCIAL_TOWER", label: "برج تجاري / إداري", labelEn: "Commercial Tower", category: "COMMERCIAL" },
  { value: "COMMERCIAL_CENTER", label: "مجمع تجاري / مركز تسوق", labelEn: "Shopping Center / Mall", category: "COMMERCIAL" },
  { value: "HOTEL", label: "فندق / شقق فندقية", labelEn: "Hotel / Hotel Apartments", category: "COMMERCIAL" },
  { value: "EVENT_HALL", label: "صالة مناسبات / فعاليات", labelEn: "Event Hall", category: "COMMERCIAL" },
];

export const MIXED_USE_PROPERTY_TYPES: PropertyTypeOption[] = [
  { value: "MIXED_BUILDING", label: "عمارة مختلطة (سكني وتجاري)", labelEn: "Mixed-use Building", category: "MIXED_USE" },
  { value: "MIXED_TOWER", label: "برج متعدد الاستخدامات", labelEn: "Mixed-use Tower", category: "MIXED_USE" },
  { value: "MIXED_COMPLEX", label: "مجمع سكني تجاري", labelEn: "Residential Commercial Complex", category: "MIXED_USE" },
  { value: "MIXED_LAND", label: "أرض متعددة الاستخدامات", labelEn: "Mixed-use Land", category: "MIXED_USE" },
];

export const AGRICULTURAL_PROPERTY_TYPES: PropertyTypeOption[] = [
  { value: "LAND", label: "أرض / قطعة أرض", labelEn: "Land / Plot", category: "AGRICULTURAL" },
  { value: "FARM", label: "مزرعة", labelEn: "Farm", category: "AGRICULTURAL" },
  { value: "AGRICULTURAL_LAND", label: "أرض زراعية / استصلاح", labelEn: "Agricultural / Reclamation Land", category: "AGRICULTURAL" },
  { value: "RURAL_RETREAT", label: "استراحة ريفية", labelEn: "Rural Retreat", category: "AGRICULTURAL" },
];

export const ALL_PROPERTY_TYPES: PropertyTypeOption[] = [
  ...RESIDENTIAL_PROPERTY_TYPES,
  ...COMMERCIAL_PROPERTY_TYPES,
  ...MIXED_USE_PROPERTY_TYPES,
  ...AGRICULTURAL_PROPERTY_TYPES,
];

export function getPropertyTypesByCategory(category: string): PropertyTypeOption[] {
  switch (category) {
    case "RESIDENTIAL":
      return RESIDENTIAL_PROPERTY_TYPES;
    case "COMMERCIAL":
      return COMMERCIAL_PROPERTY_TYPES;
    case "MIXED_USE":
      return MIXED_USE_PROPERTY_TYPES;
    case "AGRICULTURAL":
      return AGRICULTURAL_PROPERTY_TYPES;
    default:
      return ALL_PROPERTY_TYPES;
  }
}

export function getPropertyTypeLabel(typeCodeOrLabel?: string | null, lang: string = "ar"): string {
  if (!typeCodeOrLabel) return lang === "en" ? "Not Specified" : "غير محدد";
  const found = ALL_PROPERTY_TYPES.find(
    (t) => t.value === typeCodeOrLabel || t.label === typeCodeOrLabel || t.labelEn.toLowerCase() === typeCodeOrLabel.toLowerCase()
  );
  if (found) {
    return lang === "en" ? found.labelEn : found.label;
  }
  return typeCodeOrLabel;
}

export const PROPERTY_CATEGORY_OPTIONS = [
  { value: "RESIDENTIAL", label: "سكني", labelEn: "Residential" },
  { value: "COMMERCIAL", label: "تجاري وإداري", labelEn: "Commercial & Office" },
  { value: "MIXED_USE", label: "عقار مختلط", labelEn: "Mixed-use" },
  { value: "AGRICULTURAL", label: "أراضي وزراعي", labelEn: "Land & Agricultural" },
];
