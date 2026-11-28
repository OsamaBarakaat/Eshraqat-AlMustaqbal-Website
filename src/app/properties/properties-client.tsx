"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Filter,
  SlidersHorizontal,
  Building2,
  Home,
  MapPin,
  Sparkles,
  RotateCcw,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Tag,
} from "lucide-react";
import {
  ApiService,
  FALLBACK_LOCATIONS,
  ProvinceItem,
  CityItem,
  DistrictItem,
} from "@/lib/api-service";
import { Property, PropertyType, PropertyPurpose } from "@/types/property";
import { PropertyCard } from "@/components/properties/property-card";
import { useLanguage } from "@/lib/i18n";
import { FloatingGoldenBubbles } from "@/components/shared/floating-golden-bubbles";
import {
  ALL_PROPERTY_TYPES,
  getPropertyTypesByCategory,
  getPropertyTypeLabel,
} from "@/lib/constants/property-types";

const PAGE_SIZE = 12;

function PropertiesCatalogContent() {
  const { t, lang, dir } = useLanguage();
  const searchParams = useSearchParams();

  const [properties, setProperties] = useState<Property[]>([]);
  const [locations, setLocations] =
    useState<ProvinceItem[]>(FALLBACK_LOCATIONS);
  const [isLoading, setIsLoading] = useState(true);

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>("ALL");
  const [selectedPurpose, setSelectedPurpose] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [selectedCityId, setSelectedCityId] = useState<string>("ALL");
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>("ALL");
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
  const [priceInput, setPriceInput] = useState<string>("");
  const [onlyDiscounts, setOnlyDiscounts] = useState<boolean>(false);

  // Computed available property types matching selected category
  const availableTypesForCategory = useMemo(() => {
    return getPropertyTypesByCategory(selectedCategory);
  }, [selectedCategory]);

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Sync URL search params if present
  useEffect(() => {
    if (!searchParams) return;
    const purpose = searchParams.get("purpose");
    if (purpose) setSelectedPurpose(purpose.toUpperCase());

    const cat = searchParams.get("category");
    if (cat) setSelectedCategory(cat.toUpperCase());

    const type = searchParams.get("type");
    if (type) {
      const upper = type.toUpperCase();
      if (["RESIDENTIAL", "COMMERCIAL", "MIXED_USE", "AGRICULTURAL"].includes(upper)) {
        setSelectedCategory(upper);
      } else {
        setSelectedPropertyType(upper);
      }
    }

    const statusParam = searchParams.get("status");
    if (statusParam) setSelectedStatus(statusParam.toUpperCase());

    const loc = searchParams.get("location") || searchParams.get("city");
    if (loc && loc !== "ALL") setSearchTerm(loc);

    const dist = searchParams.get("district");
    if (dist && dist !== "ALL") setSearchTerm(dist);

    const distId = searchParams.get("districtId");
    if (distId && distId !== "ALL") setSelectedDistrictId(distId);

    const q = searchParams.get("search") || searchParams.get("q");
    if (q) setSearchTerm(q);

    const maxP = searchParams.get("maxPrice");
    if (maxP && !isNaN(Number(maxP))) {
      const num = Number(maxP);
      setMaxPrice(num);
      setPriceInput(String(num));
    }

    const pr = searchParams.get("priceRange");
    if (pr && pr !== "ALL") {
      const parts = pr.split("-");
      if (parts[1] && !isNaN(Number(parts[1]))) {
        const num = Number(parts[1]);
        if (num < 99999999) {
          setMaxPrice(num);
          setPriceInput(String(num));
        }
      }
    }

    const disc =
      searchParams.get("discount") || searchParams.get("hasDiscount");
    if (disc === "true") setOnlyDiscounts(true);
  }, [searchParams]);

  // 1. Fetch Dynamic Location Hierarchy from Backend API
  useEffect(() => {
    let isMounted = true;
    ApiService.getLocationsHierarchy().then((data) => {
      if (isMounted && data && data.length > 0) {
        setLocations(data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // 2. Fetch Live Properties from Backend API on Filter Change
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setCurrentPage(1); // Reset to first page on filter change

    const debounceTimer = setTimeout(() => {
      ApiService.getProperties({
        search: searchTerm,
        category: selectedCategory !== "ALL" ? selectedCategory : undefined,
        type: selectedPropertyType !== "ALL" ? selectedPropertyType : undefined,
        purpose: selectedPurpose !== "ALL" ? selectedPurpose : undefined,
        status: selectedStatus !== "ALL" ? selectedStatus : undefined,
        cityId: selectedCityId !== "ALL" ? selectedCityId : undefined,
        districtId:
          selectedDistrictId !== "ALL" ? selectedDistrictId : undefined,
        maxPrice,
        hasDiscount: onlyDiscounts ? true : undefined,
      })
        .then((data) => {
          if (isMounted) {
            setProperties(data);
            setIsLoading(false);
          }
        })
        .catch(() => {
          if (isMounted) setIsLoading(false);
        });
    }, 250);

    return () => {
      isMounted = false;
      clearTimeout(debounceTimer);
    };
  }, [
    searchTerm,
    selectedCategory,
    selectedPropertyType,
    selectedPurpose,
    selectedStatus,
    selectedCityId,
    selectedDistrictId,
    maxPrice,
    onlyDiscounts,
  ]);

  // Flattened list of all cities across provinces
  const availableCities = useMemo(() => {
    const list: CityItem[] = [];
    for (const prov of locations) {
      if (Array.isArray(prov.cities)) {
        list.push(...prov.cities);
      }
    }
    return list;
  }, [locations]);

  // Dynamically compute available districts based on selected city
  const availableDistricts = useMemo(() => {
    if (selectedCityId === "ALL") {
      const allDists: DistrictItem[] = [];
      for (const city of availableCities) {
        if (Array.isArray(city.districts)) {
          allDists.push(...city.districts);
        }
      }
      return allDists;
    }
    const foundCity = availableCities.find((c) => c.id === selectedCityId);
    return foundCity?.districts || [];
  }, [selectedCityId, availableCities]);

  // When city changes, reset district
  const handleCityChange = (cityId: string) => {
    setSelectedCityId(cityId);
    setSelectedDistrictId("ALL");
  };

  // Price handlers: manual numeric input and range slider
  const handlePriceInputChange = (val: string) => {
    setPriceInput(val);
    const cleaned = val.replace(/[^0-9]/g, "");
    if (cleaned === "" || Number(cleaned) <= 0) {
      setMaxPrice(undefined);
    } else {
      setMaxPrice(Number(cleaned));
    }
  };

  const handleSliderChange = (num: number) => {
    if (num >= 50000000) {
      // 50M+ represents unlimited in the slider
      setMaxPrice(undefined);
      setPriceInput("");
    } else {
      setMaxPrice(num);
      setPriceInput(String(num));
    }
  };

  const handleQuickPricePreset = (val: number | undefined) => {
    setMaxPrice(val);
    setPriceInput(val ? String(val) : "");
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("ALL");
    setSelectedPropertyType("ALL");
    setSelectedPurpose("ALL");
    setSelectedStatus("ALL");
    setSelectedCityId("ALL");
    setSelectedDistrictId("ALL");
    setMaxPrice(undefined);
    setPriceInput("");
    setOnlyDiscounts(false);
    setCurrentPage(1);
  };

  // Pagination calculations (strictly when properties.length > 12)
  const totalPages = Math.ceil(properties.length / PAGE_SIZE);
  const paginatedProperties = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return properties.slice(start, start + PAGE_SIZE);
  }, [properties, currentPage]);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 320, behavior: "smooth" });
    }
  };

  const startItemIndex = (currentPage - 1) * PAGE_SIZE + 1;
  const endItemIndex = Math.min(currentPage * PAGE_SIZE, properties.length);

  return (
    <div
      className={`relative min-h-screen pt-32 pb-28 bg-[#09090B] text-foreground overflow-hidden ${
        dir === "rtl" ? "text-right" : "text-left"
      }`}
    >
      {/* 1. Floating Golden Ambient Bubbles */}
      <FloatingGoldenBubbles />

      {/* 2. Main Page Content (relative z-10 over the floating bubbles) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="border-b border-white/10 pb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/15 text-[#C5A059] border border-[#C5A059]/30 text-xs font-semibold shadow-sm">
            <Building2 className="w-3.5 h-3.5" />
            <span>
              {lang === "en"
                ? "Approved Projects & Properties Catalog"
                : "كتالوج العقارات والمشاريع المعتمدة"}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {lang === "en"
              ? "Explore Latest Available Properties"
              : "استكشف أحدث العقارات المتاحة"}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed font-light">
            {lang === "en"
              ? "A curated collection of luxury villas, palaces, apartments, and corporate offices across the Kingdom, connected directly to official registries with structural guarantees."
              : "مجموعة منتقاة بعناية من الفلل والقصور والشقق والمقرات التجارية في كافة مدن ومناطق المملكة، مربوطة مباشرة بقاعدة البيانات الرسمية مع ضمانات إنشائية وصكوك إلكترونية معتمدة."}
          </p>
        </div>

        {/* Dynamic Filter Bar */}
        <div className="p-5 sm:p-6 rounded-3xl bg-[#141418]/90 backdrop-blur-xl border border-white/10 shadow-2xl space-y-5">
          {/* Top row: Search input & counts */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-96">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={
                  lang === "en"
                    ? "Search by title, city, district, or National Address..."
                    : "ابحث بالاسم، المدينة، الحي، أو العنوان الوطني..."
                }
                className="w-full pl-10 pr-4 py-2.5 bg-[#1C1C22] border border-white/10 rounded-xl text-white text-xs sm:text-sm placeholder-zinc-500 focus:outline-none focus:border-[#C5A059] transition-colors"
              />
              <Search
                className={`absolute top-3 ${
                  dir === "rtl" ? "left-3" : "right-3"
                } w-4 h-4 text-zinc-400`}
              />
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-xs text-zinc-400 flex items-center gap-2">
                <span>{lang === "en" ? "Found:" : "المطابق:"}</span>
                <strong className="text-[#C5A059] font-mono text-sm">
                  {properties.length}
                </strong>
                <span>{lang === "en" ? "properties" : "عقار"}</span>
                {isLoading && (
                  <Loader2 className="w-3.5 h-3.5 text-[#C5A059] animate-spin" />
                )}
              </span>

              <button
                type="button"
                onClick={() => setOnlyDiscounts((prev) => !prev)}
                className={`text-xs px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all cursor-pointer font-semibold ${
                  onlyDiscounts
                    ? "bg-rose-500/20 text-rose-400 border-rose-500/50 shadow-md shadow-rose-500/20"
                    : "bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 border-white/10"
                }`}
              >
                <Tag className="w-3.5 h-3.5 text-rose-400" />
                <span>
                  {lang === "en" ? "Offers & Discounts" : "عروض وخصومات"}
                </span>
              </button>

              <button
                onClick={resetFilters}
                className="text-xs text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === "en" ? "Reset" : "إعادة ضبط"}</span>
              </button>
            </div>
          </div>

          {/* Bottom row: Dynamic Filters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3 pt-4 border-t border-white/5">
            {/* 1. Category */}
            <div>
              <label className="block text-[11px] font-semibold text-zinc-300 mb-1.5">
                {lang === "en" ? "Category" : "تصنيف العقار"}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 bg-[#1C1C22] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-[#C5A059] cursor-pointer"
              >
                <option value="ALL">
                  {lang === "en" ? "All Categories" : "كل التصنيفات"}
                </option>
                <option value="RESIDENTIAL">
                  {lang === "en" ? "Residential" : "سكني"}
                </option>
                <option value="COMMERCIAL">
                  {lang === "en" ? "Commercial & Office" : "تجاري وإداري"}
                </option>
                <option value="MIXED_USE">
                  {lang === "en" ? "Mixed-use" : "عقار مختلط"}
                </option>
                <option value="AGRICULTURAL">
                  {lang === "en" ? "Land & Agricultural" : "أراضي وزراعي"}
                </option>
              </select>
            </div>

            {/* 2. Property Type */}
            <div>
              <label className="block text-[11px] font-semibold text-zinc-300 mb-1.5">
                {lang === "en" ? "Property Type" : "نوع العقار"}
              </label>
              <select
                value={selectedPropertyType}
                onChange={(e) => setSelectedPropertyType(e.target.value)}
                className="w-full px-3 py-2 bg-[#1C1C22] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-[#C5A059] cursor-pointer"
              >
                <option value="ALL">
                  {lang === "en" ? "All Types" : "كل أنواع العقارات"}
                </option>
                <optgroup label={lang === "en" ? "Matching Category" : "الأنواع المتوافقة مع التصنيف"}>
                  {availableTypesForCategory.map((t) => (
                    <option key={t.value} value={t.value}>
                      {lang === "en" ? t.labelEn : t.label}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={lang === "en" ? "Other Types" : "كافة أنواع العقارات الأخرى"}>
                  {ALL_PROPERTY_TYPES.filter((t) => t.category !== selectedCategory).map((t) => (
                    <option key={t.value} value={t.value}>
                      {lang === "en" ? t.labelEn : t.label}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* 2. Purpose */}
            <div>
              <label className="block text-[11px] font-semibold text-zinc-300 mb-1.5">
                {lang === "en" ? "Purpose" : "الغرض"}
              </label>
              <select
                value={selectedPurpose}
                onChange={(e) => setSelectedPurpose(e.target.value)}
                className="w-full px-3 py-2 bg-[#1C1C22] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-[#C5A059] cursor-pointer"
              >
                <option value="ALL">
                  {lang === "en" ? "All (Sale & Rent)" : "الكل (بيع وإيجار)"}
                </option>
                <option value="SALE">
                  {lang === "en" ? "For Sale" : "للبيع"}
                </option>
                <option value="RENT">
                  {lang === "en" ? "For Rent" : "للإيجار"}
                </option>
              </select>
            </div>

            {/* 3. Availability Status (حالة العقار) */}
            <div>
              <label className="block text-[11px] font-semibold text-zinc-300 mb-1.5">
                {lang === "en" ? "Status" : "حالة العقار"}
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 bg-[#1C1C22] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-[#C5A059] cursor-pointer"
              >
                <option value="ALL">
                  {lang === "en" ? "All (Available & Sold)" : "الكل (شامل المتاح والمباع)"}
                </option>
                <option value="PUBLISHED">
                  {lang === "en" ? "Available Only" : "متاح فقط"}
                </option>
                <option value="SOLD">
                  {lang === "en" ? "Sold Properties" : "تم البيع"}
                </option>
                <option value="RENTED">
                  {lang === "en" ? "Rented Properties" : "تم التأجير"}
                </option>
              </select>
            </div>

            {/* 3. Dynamic City Dropdown */}
            <div>
              <label className="block text-[11px] font-semibold text-zinc-300 mb-1.5">
                {lang === "en" ? "City" : "المدينة"}
              </label>
              <select
                value={selectedCityId}
                onChange={(e) => handleCityChange(e.target.value)}
                className="w-full px-3 py-2 bg-[#1C1C22] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-[#C5A059] cursor-pointer"
              >
                <option value="ALL">
                  {lang === "en"
                    ? "All Cities & Regions"
                    : "كافة المدن والمناطق"}
                </option>
                {availableCities.map((city) => (
                  <option key={city.id} value={city.id}>
                    {lang === "ar" ? city.nameArabic : city.nameEnglish}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Dynamic District Dropdown (Depends on City) */}
            <div>
              <label className="block text-[11px] font-semibold text-zinc-300 mb-1.5">
                {lang === "en"
                  ? `District ${selectedCityId !== "ALL" ? "(by city)" : ""}`
                  : `الحي ${selectedCityId !== "ALL" ? `(حسب المدينة)` : ""}`}
              </label>
              <select
                value={selectedDistrictId}
                onChange={(e) => setSelectedDistrictId(e.target.value)}
                className="w-full px-3 py-2 bg-[#1C1C22] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-[#C5A059] cursor-pointer"
              >
                <option value="ALL">
                  {lang === "en" ? "All Districts" : "كافة الأحياء"}
                </option>
                {availableDistricts.map((dist) => (
                  <option key={dist.id} value={dist.id}>
                    {lang === "ar" ? dist.nameArabic : dist.nameEnglish}
                  </option>
                ))}
              </select>
            </div>

            {/* 5. Max Price with Manual Input & Range Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-[11px] font-semibold text-zinc-300">
                  {lang === "en" ? "Max Price:" : "الحد الأقصى للسعر:"}
                </label>
              </div>

              {/* Manual input by hand */}
              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder={
                    lang === "en"
                      ? "Enter max price (e.g. 30000000)..."
                      : "اكتب السعر باليد (مثال: 30000000)..."
                  }
                  value={priceInput}
                  onChange={(e) => handlePriceInputChange(e.target.value)}
                  className="w-full px-3 py-1.5 bg-[#1C1C22] border border-white/10 rounded-xl text-white font-mono text-xs focus:outline-none focus:border-[#C5A059] placeholder:text-zinc-600 transition-colors"
                />
                {/* {priceInput ? (
                  <button
                    type="button"
                    onClick={() => handleQuickPricePreset(undefined)}
                    className={`absolute top-1/2 -translate-y-1/2 ${
                      dir === "rtl" ? "left-2" : "right-2"
                    } text-[10px] text-zinc-400 hover:text-white px-1.5 py-0.5 rounded bg-white/10 cursor-pointer`}
                    title={
                      lang === "en" ? "Clear price limit" : "إلغاء الحد الأقصى"
                    }
                  >
                    ×
                  </button>
                ) : null} */}
              </div>

              {/* Range Slider up to 50M */}
              {/* <input
                type="range"
                min={1000000}
                max={50000000}
                step={1000000}
                value={
                  maxPrice !== undefined
                    ? Math.min(maxPrice, 50000000)
                    : 50000000
                }
                onChange={(e) => handleSliderChange(Number(e.target.value))}
                className="w-full accent-[#C5A059] cursor-pointer block"
              /> */}

              {/* Quick Preset Buttons */}
              {/* <div className="flex items-center gap-1 pt-0.5 overflow-x-auto text-[10px]">
                <button
                  type="button"
                  onClick={() => handleQuickPricePreset(undefined)}
                  className={`px-1.5 py-0.5 rounded border transition-all shrink-0 cursor-pointer ${
                    maxPrice === undefined
                      ? "bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]/40 font-bold"
                      : "bg-white/5 text-zinc-400 border-white/5 hover:text-white"
                  }`}
                >
                  {lang === "en" ? "All" : "الكل"}
                </button>
                {[10000000, 20000000, 30000000, 50000000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleQuickPricePreset(preset)}
                    className={`px-1.5 py-0.5 rounded border transition-all shrink-0 cursor-pointer ${
                      maxPrice === preset
                        ? "bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]/40 font-bold"
                        : "bg-white/5 text-zinc-400 border-white/5 hover:text-white"
                    }`}
                  >
                    {preset / 1000000}M
                  </button>
                ))}
              </div> */}
            </div>
          </div>
        </div>

        {/* Catalog Grid */}
        {isLoading ? (
          <div className="py-24 text-center rounded-3xl bg-[#141418]/60 border border-white/5 space-y-3">
            <Loader2 className="w-8 h-8 text-[#C5A059] animate-spin mx-auto" />
            <p className="text-sm font-semibold text-zinc-300">
              {lang === "en"
                ? "Loading and updating properties from system..."
                : "جاري تحميل وتحديث العقارات من النظام..."}
            </p>
          </div>
        ) : properties.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-[#141418]/80 border border-white/5 space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center">
              <Home className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <p className="text-base font-bold text-white">
                {lang === "en"
                  ? "No properties match your current search criteria"
                  : "لا توجد عقارات مطابقة لمعايير البحث الحالية"}
              </p>
              <p className="text-xs text-zinc-400">
                {lang === "en"
                  ? "Try selecting another city or expanding price range and districts"
                  : "جرب اختيار مدينة أخرى أو توسيع نطاق السعر والأحياء"}
              </p>
            </div>
            <button
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#C5A059] text-black hover:brightness-110 cursor-pointer shadow-lg shadow-[#C5A059]/20 transition-all"
            >
              {lang === "en" ? "Show All Properties" : "عرض كافة العقارات"}
            </button>
          </div>
        ) : (
          <>
            {/* Properties Grid (12 items max per page) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {paginatedProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            {/* Pagination Controls - Strictly Hidden if Properties Count <= 12 */}
            {totalPages > 1 && (
              <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Information Text */}
                <div className="text-xs text-zinc-400">
                  {lang === "ar" ? (
                    <span>
                      عرض{" "}
                      <strong className="text-white font-mono">
                        {startItemIndex} - {endItemIndex}
                      </strong>{" "}
                      من أصل{" "}
                      <strong className="text-[#C5A059] font-mono">
                        {properties.length}
                      </strong>{" "}
                      عقار
                    </span>
                  ) : (
                    <span>
                      Showing{" "}
                      <strong className="text-white font-mono">
                        {startItemIndex} - {endItemIndex}
                      </strong>{" "}
                      of{" "}
                      <strong className="text-[#C5A059] font-mono">
                        {properties.length}
                      </strong>{" "}
                      properties
                    </span>
                  )}
                </div>

                {/* Page Navigation Buttons */}
                <div className="flex items-center gap-1.5">
                  {/* Prev Button */}
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-semibold bg-[#141418] border border-white/5 text-zinc-300 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-1 cursor-pointer"
                    title={lang === "ar" ? "الصفحة السابقة" : "Previous Page"}
                  >
                    {dir === "rtl" ? (
                      <ChevronRight className="w-4 h-4" />
                    ) : (
                      <ChevronLeft className="w-4 h-4" />
                    )}
                    <span className="hidden sm:inline">
                      {lang === "ar" ? "السابق" : "Prev"}
                    </span>
                  </button>

                  {/* Number Buttons */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => {
                      const isActive = pageNum === currentPage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handlePageChange(pageNum)}
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            isActive
                              ? "bg-gradient-to-r from-[#C5A059] to-[#D4AF37] text-black shadow-lg shadow-[#C5A059]/30 scale-105"
                              : "bg-[#141418] border border-white/5 text-zinc-300 hover:text-white hover:bg-white/10"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                  )}

                  {/* Next Button */}
                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-semibold bg-[#141418] border border-white/5 text-zinc-300 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-1 cursor-pointer"
                    title={lang === "ar" ? "الصفحة التالية" : "Next Page"}
                  >
                    <span className="hidden sm:inline">
                      {lang === "ar" ? "التالي" : "Next"}
                    </span>
                    {dir === "rtl" ? (
                      <ChevronLeft className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function PropertiesCatalogClient() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 pb-24 bg-[#09090B] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#C5A059] animate-spin" />
        </div>
      }
    >
      <PropertiesCatalogContent />
    </Suspense>
  );
}
