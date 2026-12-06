import { Property, PropertyType, PropertyPurpose, PropertyCategory } from "@/types/property";
import { ClientBooking } from "@/lib/client-bookings";

const RAW_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://eshraqatalmustaqbal.com/api/v1";

export const getApiBaseUrl = (): string => {
  if (typeof window !== "undefined") {
    return "/api/v1";
  }
  return RAW_API_BASE_URL;
};

const API_BASE_URL = {
  toString: () => getApiBaseUrl(),
  valueOf: () => getApiBaseUrl(),
  [Symbol.toPrimitive]: () => getApiBaseUrl(),
} as unknown as string;

export interface DistrictItem {
  id: string;
  cityId: string;
  nameArabic: string;
  nameEnglish: string;
  enabled?: boolean;
}

export interface CityItem {
  id: string;
  provinceId: string;
  nameArabic: string;
  nameEnglish: string;
  districts: DistrictItem[];
  enabled?: boolean;
}

export interface ProvinceItem {
  id: string;
  nameArabic: string;
  nameEnglish: string;
  cities: CityItem[];
  enabled?: boolean;
}

// Fallback Location Hierarchy matching Saudi Cities & Districts if offline
export interface ClientInquiry {
  id: string;
  senderName: string;
  senderPhone: string;
  senderEmail?: string;
  type: string;
  relatedPropertyId?: string;
  relatedPropertyTitle?: string;
  relatedPropertyCode?: string;
  subject: string;
  message: string;
  status: "NEW" | "IN_PROGRESS" | "REPLIED" | "CLOSED";
  assignedEmployeeName?: string;
  replyNotes?: string;
  submittedAt: string;
  repliedAt?: string;
}

export const FALLBACK_LOCATIONS: ProvinceItem[] = [
  {
    "id": "a27f0451-fdde-4785-92d4-8f1d007ce749",
    "nameArabic": "منطقة الرياض",
    "nameEnglish": "Riyadh Province",
    "cities": [
      {
        "id": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
        "provinceId": "a27f0451-fdde-4785-92d4-8f1d007ce749",
        "nameArabic": "مدينة الرياض",
        "nameEnglish": "Riyadh City",
        "districts": [
          {
            "id": "83ab6605-b753-492e-ae31-1cea865c7f97",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي النرجس",
            "nameEnglish": "An Narjis"
          },
          {
            "id": "024300e6-96c7-4601-a575-76396be22eac",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي الياسمين",
            "nameEnglish": "Al Yasmin"
          },
          {
            "id": "8a834bac-d089-40bb-af83-75442d9221cc",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي الملقا",
            "nameEnglish": "Al Malqa"
          },
          {
            "id": "cbf6c8f4-eda7-4d23-ad37-7de4190c23bc",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي حطين",
            "nameEnglish": "Hittin"
          },
          {
            "id": "aa7b7124-d6db-47a2-9cad-2dad9858bb4d",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي العليا",
            "nameEnglish": "Al Olaya"
          },
          {
            "id": "d98ffc0a-6cbe-41a2-8fd8-eaf1fb952fb7",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي الصحافة",
            "nameEnglish": "As Sahafah"
          },
          {
            "id": "68d4efe0-9b95-4c15-9370-5ba2300a430a",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي العارض",
            "nameEnglish": "Al Arid"
          },
          {
            "id": "f3de7686-8fd7-42a7-b055-235bc2b26807",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي الرمال",
            "nameEnglish": "Ar Rimal"
          },
          {
            "id": "ab6530c1-e466-485d-bb73-644f6942fd99",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي القيروان",
            "nameEnglish": "Al Qayrawan"
          },
          {
            "id": "1c5fd1f2-f16d-45cb-9c9b-f8e8ea101bcb",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي العقيق",
            "nameEnglish": "Al Aqiq"
          },
          {
            "id": "81a8bf62-ab85-47fe-a912-52cb3a61a21d",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي السليمانية",
            "nameEnglish": "As Sulimaniyah"
          },
          {
            "id": "5a89cc02-2ee5-458e-b2c9-58ac4761c2af",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Ar Rawdah"
          },
          {
            "id": "277b70a7-20d3-4172-864c-2b7f4dbca642",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي قرطبة",
            "nameEnglish": "Qurtubah"
          },
          {
            "id": "b1f9a145-e7e4-4254-a4ba-4c666a79ef66",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي المونسية",
            "nameEnglish": "Al Munsiyah"
          },
          {
            "id": "a1272b09-05fe-440e-b10b-d7e000c77dec",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي اليرموك",
            "nameEnglish": "Al Yarmuk"
          },
          {
            "id": "407e0ba8-98db-4833-b96d-6bc673d11250",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي النزهة",
            "nameEnglish": "An Nuzhah"
          },
          {
            "id": "27fb9782-f022-441f-accd-1ff6598e8978",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي الربيع",
            "nameEnglish": "Ar Rabi"
          },
          {
            "id": "82cf9e79-de7e-4dcf-b5f9-8ad30aaa840d",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي التعاون",
            "nameEnglish": "At Taawun"
          },
          {
            "id": "9e6fa00b-755f-43a3-9b78-594768adf504",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي طويق",
            "nameEnglish": "Tuwaiq"
          },
          {
            "id": "612bf8f5-2e5e-4354-a499-6feef11d6f34",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي ظهرة لبن",
            "nameEnglish": "Dhahrat Laban"
          },
          {
            "id": "b6b6f1cd-daad-487e-8d37-530abf289903",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي الشفا",
            "nameEnglish": "Ash Shifa"
          },
          {
            "id": "63fa403a-a51e-495b-9326-0f4938adb9ac",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي السويدي",
            "nameEnglish": "As Suwaidi"
          },
          {
            "id": "9a22a366-5b64-4858-bb2b-b9d63325a98f",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي النسيم",
            "nameEnglish": "An Naseem"
          },
          {
            "id": "f3467206-ed17-47f5-a695-bbc641700041",
            "cityId": "db54a91d-16b7-49aa-b4e0-4b8e30c90202",
            "nameArabic": "حي الحمراء",
            "nameEnglish": "Al Hamra"
          }
        ]
      },
      {
        "id": "3841985e-3e62-4c4c-b765-00a41ed8c0cd",
        "provinceId": "a27f0451-fdde-4785-92d4-8f1d007ce749",
        "nameArabic": "الخرج",
        "nameEnglish": "Al-Kharj",
        "districts": [
          {
            "id": "28a59bd7-68a5-428e-8243-de8c11554dcf",
            "cityId": "3841985e-3e62-4c4c-b765-00a41ed8c0cd",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Ar Rawdah"
          },
          {
            "id": "c79e8eff-3d9c-4926-9278-db92450d35b7",
            "cityId": "3841985e-3e62-4c4c-b765-00a41ed8c0cd",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "f084a654-fa63-44a4-bd10-f818d0369dd1",
            "cityId": "3841985e-3e62-4c4c-b765-00a41ed8c0cd",
            "nameArabic": "حي الأندلس",
            "nameEnglish": "Al Andalus"
          },
          {
            "id": "594e2bd3-ed7f-44ba-a60d-d5e02156d5f9",
            "cityId": "3841985e-3e62-4c4c-b765-00a41ed8c0cd",
            "nameArabic": "حي الورود",
            "nameEnglish": "Al Wurud"
          },
          {
            "id": "b8bf2ade-ad85-4aee-9cf3-1d82d3d1ae3b",
            "cityId": "3841985e-3e62-4c4c-b765-00a41ed8c0cd",
            "nameArabic": "حي السلام",
            "nameEnglish": "As Salam"
          },
          {
            "id": "1eb3e2ad-9844-4a1f-81db-cc239211b886",
            "cityId": "3841985e-3e62-4c4c-b765-00a41ed8c0cd",
            "nameArabic": "حي غرناطة",
            "nameEnglish": "Gharnatah"
          }
        ]
      },
      {
        "id": "63aecb3c-ff9d-40c9-90d8-75a083783f78",
        "provinceId": "a27f0451-fdde-4785-92d4-8f1d007ce749",
        "nameArabic": "الدرعية",
        "nameEnglish": "Diriyah",
        "districts": [
          {
            "id": "2f3f8621-3b00-4efd-aa02-4e19dbf5a922",
            "cityId": "63aecb3c-ff9d-40c9-90d8-75a083783f78",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "c9b35694-fc68-445f-80c1-0ab15c0296c0",
            "cityId": "63aecb3c-ff9d-40c9-90d8-75a083783f78",
            "nameArabic": "حي الفيصلية",
            "nameEnglish": "Al Faisaliyah"
          },
          {
            "id": "2d52255c-3a1b-4b3d-b68b-a2733cf4d41f",
            "cityId": "63aecb3c-ff9d-40c9-90d8-75a083783f78",
            "nameArabic": "حي جاكس",
            "nameEnglish": "JAX"
          },
          {
            "id": "68768cda-e9c1-4075-af4c-0d00b600d9bd",
            "cityId": "63aecb3c-ff9d-40c9-90d8-75a083783f78",
            "nameArabic": "حي ظهرة العودة",
            "nameEnglish": "Dhahrat Al Owdah"
          }
        ]
      },
      {
        "id": "5426e9d0-9cfd-4e50-a2aa-aa637677576d",
        "provinceId": "a27f0451-fdde-4785-92d4-8f1d007ce749",
        "nameArabic": "المجمعة",
        "nameEnglish": "Al Majma'ah",
        "districts": [
          {
            "id": "e4ee2248-d5eb-486f-829f-b19aa9c00397",
            "cityId": "5426e9d0-9cfd-4e50-a2aa-aa637677576d",
            "nameArabic": "حي الفيحاء",
            "nameEnglish": "Al Fayha"
          },
          {
            "id": "b97e2a2b-5de9-46a7-9180-116061e43d56",
            "cityId": "5426e9d0-9cfd-4e50-a2aa-aa637677576d",
            "nameArabic": "حي اليرموك",
            "nameEnglish": "Al Yarmuk"
          },
          {
            "id": "0cc1bf9f-ef39-4cfd-8b74-37e6e940cd57",
            "cityId": "5426e9d0-9cfd-4e50-a2aa-aa637677576d",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Ar Rawdah"
          }
        ]
      },
      {
        "id": "86af06ca-8230-4f05-bb05-6982acc71f31",
        "provinceId": "a27f0451-fdde-4785-92d4-8f1d007ce749",
        "nameArabic": "الدوادمي",
        "nameEnglish": "Al Duwadimi",
        "districts": [
          {
            "id": "b79d72bb-7ba3-4af1-9224-d7eb6b7d79cd",
            "cityId": "86af06ca-8230-4f05-bb05-6982acc71f31",
            "nameArabic": "حي الدرعية",
            "nameEnglish": "Al Diriyah"
          },
          {
            "id": "d8f1a703-33eb-4112-a6f3-2385fc093176",
            "cityId": "86af06ca-8230-4f05-bb05-6982acc71f31",
            "nameArabic": "حي القدس",
            "nameEnglish": "Al Quds"
          },
          {
            "id": "6249a3ff-617e-4bbb-a98e-5121f13fbbf0",
            "cityId": "86af06ca-8230-4f05-bb05-6982acc71f31",
            "nameArabic": "حي الخليج",
            "nameEnglish": "Al Khaleej"
          }
        ]
      },
      {
        "id": "5adbf2ab-2ba6-4f0a-94a8-5a94356f9fba",
        "provinceId": "a27f0451-fdde-4785-92d4-8f1d007ce749",
        "nameArabic": "وادي الدواسر",
        "nameEnglish": "Wadi ad-Dawasir",
        "districts": [
          {
            "id": "9514acbf-c5e3-4650-a1d0-9c30b406d241",
            "cityId": "5adbf2ab-2ba6-4f0a-94a8-5a94356f9fba",
            "nameArabic": "حي الخماسين",
            "nameEnglish": "Al Khamasin"
          },
          {
            "id": "f4dd653c-6b97-4a32-b249-bc9cece6bf07",
            "cityId": "5adbf2ab-2ba6-4f0a-94a8-5a94356f9fba",
            "nameArabic": "حي النويعمة",
            "nameEnglish": "An Nuwayimah"
          },
          {
            "id": "92945575-a75b-4c6a-82b6-6a1764765e37",
            "cityId": "5adbf2ab-2ba6-4f0a-94a8-5a94356f9fba",
            "nameArabic": "حي اللدام",
            "nameEnglish": "Al Lidam"
          }
        ]
      },
      {
        "id": "b5b9f864-5181-416b-acf2-2374f38a3b36",
        "provinceId": "a27f0451-fdde-4785-92d4-8f1d007ce749",
        "nameArabic": "المزاحمية",
        "nameEnglish": "Al-Muzahmiyya",
        "districts": [
          {
            "id": "52aab248-f514-44a7-93e9-62ef51dc3cea",
            "cityId": "b5b9f864-5181-416b-acf2-2374f38a3b36",
            "nameArabic": "حي نوارة",
            "nameEnglish": "Nuwarah"
          },
          {
            "id": "9f357d15-e7bb-46d7-8f49-4d6b214e8a3e",
            "cityId": "b5b9f864-5181-416b-acf2-2374f38a3b36",
            "nameArabic": "حي شخيب",
            "nameEnglish": "Shukhaib"
          },
          {
            "id": "ded0a250-a49e-4377-bcdb-2b4140b328e5",
            "cityId": "b5b9f864-5181-416b-acf2-2374f38a3b36",
            "nameArabic": "حي الغطغط",
            "nameEnglish": "Al Ghutghut"
          }
        ]
      },
      {
        "id": "644fb57e-16db-4f6f-9b91-7dbc91b557ea",
        "provinceId": "a27f0451-fdde-4785-92d4-8f1d007ce749",
        "nameArabic": "الزلفي",
        "nameEnglish": "Az Zulfi",
        "districts": [
          {
            "id": "f365d633-6762-4995-9018-f55b406fdf13",
            "cityId": "644fb57e-16db-4f6f-9b91-7dbc91b557ea",
            "nameArabic": "حي الصديق",
            "nameEnglish": "As Siddiq"
          },
          {
            "id": "4153ee6b-384d-42ca-bd11-2a441013f01d",
            "cityId": "644fb57e-16db-4f6f-9b91-7dbc91b557ea",
            "nameArabic": "حي اليمامة",
            "nameEnglish": "Al Yamamah"
          },
          {
            "id": "f88d6a9b-2ac4-44a3-b0f7-a5730d85a2f8",
            "cityId": "644fb57e-16db-4f6f-9b91-7dbc91b557ea",
            "nameArabic": "حي الفاروق",
            "nameEnglish": "Al Faruq"
          }
        ]
      },
      {
        "id": "c5c051d0-461d-4196-b99a-d4456012f29f",
        "provinceId": "a27f0451-fdde-4785-92d4-8f1d007ce749",
        "nameArabic": "شقراء",
        "nameEnglish": "Shaqra",
        "districts": [
          {
            "id": "0da01f4b-f307-4088-80de-2a750eb60194",
            "cityId": "c5c051d0-461d-4196-b99a-d4456012f29f",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Ar Rawdah"
          },
          {
            "id": "bfa644a4-bb05-42e9-b3ff-1d0d0cc482b3",
            "cityId": "c5c051d0-461d-4196-b99a-d4456012f29f",
            "nameArabic": "حي التأهيل",
            "nameEnglish": "Al Taheel"
          }
        ]
      },
      {
        "id": "9ba009aa-cf16-4966-bedb-0b04bf5d38bc",
        "provinceId": "a27f0451-fdde-4785-92d4-8f1d007ce749",
        "nameArabic": "حوطة بني تميم",
        "nameEnglish": "Hawtat Bani Tamim",
        "districts": [
          {
            "id": "5f53a887-d098-4955-8676-8f6ae4e049d4",
            "cityId": "9ba009aa-cf16-4966-bedb-0b04bf5d38bc",
            "nameArabic": "حي السلام",
            "nameEnglish": "As Salam"
          },
          {
            "id": "3db720e6-68b5-44fe-9fe0-c9c1df43d444",
            "cityId": "9ba009aa-cf16-4966-bedb-0b04bf5d38bc",
            "nameArabic": "حي الحلوة",
            "nameEnglish": "Al Hilwah"
          }
        ]
      }
    ]
  },
  {
    "id": "9f89f87d-df70-4b82-a0f9-516d7d158a31",
    "nameArabic": "منطقة مكة المكرمة",
    "nameEnglish": "Makkah Province",
    "cities": [
      {
        "id": "5ac61aaa-1730-4192-8454-f694f6ecb90b",
        "provinceId": "9f89f87d-df70-4b82-a0f9-516d7d158a31",
        "nameArabic": "ابحر",
        "nameEnglish": "ebhr",
        "districts": []
      },
      {
        "id": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
        "provinceId": "9f89f87d-df70-4b82-a0f9-516d7d158a31",
        "nameArabic": "مكة المكرمة",
        "nameEnglish": "Makkah",
        "districts": [
          {
            "id": "3d44deac-e2b4-491e-881c-72e7600f5900",
            "cityId": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
            "nameArabic": "حي العوالي",
            "nameEnglish": "Al Awali"
          },
          {
            "id": "96e3310c-2027-428e-a038-c1882441b077",
            "cityId": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
            "nameArabic": "حي الشوقية",
            "nameEnglish": "Ash Shawqiyyah"
          },
          {
            "id": "87e20d76-a892-46d8-8bf4-f7f02f60f196",
            "cityId": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
            "nameArabic": "حي بطحاء قريش",
            "nameEnglish": "Batha Quraysh"
          },
          {
            "id": "2db59d3c-0f8b-4b6b-918c-453f5cfd199a",
            "cityId": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
            "nameArabic": "حي العزيزية",
            "nameEnglish": "Al Aziziyah"
          },
          {
            "id": "4a9c1317-ccba-441c-aa25-99fec88feda5",
            "cityId": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
            "nameArabic": "حي النوارية",
            "nameEnglish": "An Nawwariyyah"
          },
          {
            "id": "30a93fa0-99d7-4ecd-9e10-ab75096a37b5",
            "cityId": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
            "nameArabic": "حي الزاهر",
            "nameEnglish": "Az Zahir"
          },
          {
            "id": "d7c7944d-60b2-4297-bf8d-333007aa397e",
            "cityId": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
            "nameArabic": "حي الرصيفة",
            "nameEnglish": "Ar Rusayfah"
          },
          {
            "id": "6b78b9a8-cb98-40bc-881b-c15cfbfe91f6",
            "cityId": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
            "nameArabic": "حي الشرائع",
            "nameEnglish": "Ash Sharai"
          },
          {
            "id": "a657868a-bce8-4898-a673-fb83e9c242ac",
            "cityId": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
            "nameArabic": "حي النسيم",
            "nameEnglish": "An Naseem"
          },
          {
            "id": "c3cd4b1e-0340-4c6a-a8f4-29fb555ec858",
            "cityId": "41292bd3-d3e1-42ff-841e-a3c0bbf50a93",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          }
        ]
      },
      {
        "id": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
        "provinceId": "9f89f87d-df70-4b82-a0f9-516d7d158a31",
        "nameArabic": "مدينة جدة",
        "nameEnglish": "Jeddah City",
        "districts": [
          {
            "id": "1bb59380-e2ed-4a87-b8a7-36dfc6fb372e",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "أبحر الشمالية",
            "nameEnglish": "North Obhur"
          },
          {
            "id": "5ce7f326-c179-4c57-9561-8c08a8e390ad",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي الشاطئ",
            "nameEnglish": "Al Shati"
          },
          {
            "id": "f9cd1bb3-c973-4e79-9162-d552757af787",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي أبحر الشمالية",
            "nameEnglish": "North Obhur"
          },
          {
            "id": "bbae0f61-949c-465c-9aa6-bf9bae03cb0b",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي أبحر الجنوبية",
            "nameEnglish": "South Obhur"
          },
          {
            "id": "dfbfe536-de95-43cf-9ba4-03ccaf1d43fa",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي الحمراء",
            "nameEnglish": "Al Hamra"
          },
          {
            "id": "10186206-b922-4d6e-bd90-fe05056cd08f",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Al Rawdah"
          },
          {
            "id": "7059eba8-6bec-4254-9a21-8d78a9db85d0",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي السلامة",
            "nameEnglish": "Al Salamah"
          },
          {
            "id": "5b23e4d8-1877-4e8f-9da4-d31f966fa992",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي الزهراء",
            "nameEnglish": "Al Zahra"
          },
          {
            "id": "2c802db3-405b-4b69-8d59-592129ecf0aa",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي النعيم",
            "nameEnglish": "Al Naeem"
          },
          {
            "id": "91187058-d5f0-4dfc-8d25-9394f0096987",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي المرجان",
            "nameEnglish": "Al Murjan"
          },
          {
            "id": "97b12d14-3f28-46f5-bd60-eb33785ed818",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي البساتين",
            "nameEnglish": "Al Basateen"
          },
          {
            "id": "4fa7d6e1-0be9-4adf-b479-84bd6f85d42f",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي المحمدية",
            "nameEnglish": "Al Mohammedia"
          },
          {
            "id": "781b40ed-f5c0-4812-9c6b-a42004e6c758",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي الصفا",
            "nameEnglish": "Al Safa"
          },
          {
            "id": "62c6847b-18bd-4403-a5d2-9ae48462b597",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي الفيصلية",
            "nameEnglish": "Al Faisaliyah"
          },
          {
            "id": "17e66a04-5231-4557-a12b-e7ffa4ef5ff8",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي النسيم",
            "nameEnglish": "Al Naseem"
          },
          {
            "id": "bc026a6a-1543-4b72-bd82-f13a6853a480",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي المروة",
            "nameEnglish": "Al Marwah"
          },
          {
            "id": "00625d83-41c2-479a-80ab-57aed488d6d1",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي الياقوت",
            "nameEnglish": "Al Yaqoot"
          },
          {
            "id": "8d430c08-71d9-43a1-8327-20f396aee74b",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي السامر",
            "nameEnglish": "Al Samer"
          },
          {
            "id": "f4f51535-e3fa-49b0-add1-322b27cb4afc",
            "cityId": "2647aa5c-6b2b-4798-9a09-661e2acf9475",
            "nameArabic": "حي طيبة",
            "nameEnglish": "Taybah"
          }
        ]
      },
      {
        "id": "a4c91ebb-ee01-4527-9bab-16bc18bc328f",
        "provinceId": "9f89f87d-df70-4b82-a0f9-516d7d158a31",
        "nameArabic": "الطائف",
        "nameEnglish": "Taif",
        "districts": [
          {
            "id": "00aabe9b-38ff-496a-972c-ba2b2b4428a0",
            "cityId": "a4c91ebb-ee01-4527-9bab-16bc18bc328f",
            "nameArabic": "حي الشفا",
            "nameEnglish": "Ash Shafa"
          },
          {
            "id": "714db51a-471b-486c-90e9-310a229a4bc8",
            "cityId": "a4c91ebb-ee01-4527-9bab-16bc18bc328f",
            "nameArabic": "حي الهدا",
            "nameEnglish": "Al Hada"
          },
          {
            "id": "1de0e9c0-d656-4979-a85d-2c76e00b9b0d",
            "cityId": "a4c91ebb-ee01-4527-9bab-16bc18bc328f",
            "nameArabic": "حي الحوية",
            "nameEnglish": "Al Hawiyah"
          },
          {
            "id": "282dbf61-ba33-40d4-a7d3-76f3c3d4f413",
            "cityId": "a4c91ebb-ee01-4527-9bab-16bc18bc328f",
            "nameArabic": "حي شهار",
            "nameEnglish": "Shehar"
          },
          {
            "id": "f369b019-3821-4344-aaa6-0f14ed758777",
            "cityId": "a4c91ebb-ee01-4527-9bab-16bc18bc328f",
            "nameArabic": "حي الفيصلية",
            "nameEnglish": "Al Faisaliyah"
          },
          {
            "id": "d48cde86-3ef6-49eb-b699-8df73490052c",
            "cityId": "a4c91ebb-ee01-4527-9bab-16bc18bc328f",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "b0fa6cb9-8135-491d-bcc5-600799b1fc71",
            "cityId": "a4c91ebb-ee01-4527-9bab-16bc18bc328f",
            "nameArabic": "حي الوسام",
            "nameEnglish": "Al Wessam"
          }
        ]
      },
      {
        "id": "14b76bbb-17aa-43e6-a5b1-8f3b9766b6ea",
        "provinceId": "9f89f87d-df70-4b82-a0f9-516d7d158a31",
        "nameArabic": "رابغ",
        "nameEnglish": "Rabigh",
        "districts": [
          {
            "id": "2d5aabc3-777d-4fa2-82e6-0e36207313b9",
            "cityId": "14b76bbb-17aa-43e6-a5b1-8f3b9766b6ea",
            "nameArabic": "حي المرجانية",
            "nameEnglish": "Al Marjaniyah"
          },
          {
            "id": "9b5b545d-0633-44e1-9b07-48464ce133fb",
            "cityId": "14b76bbb-17aa-43e6-a5b1-8f3b9766b6ea",
            "nameArabic": "حي الصفا",
            "nameEnglish": "Al Safa"
          },
          {
            "id": "8850966a-726d-46b5-ad78-04a36f445b2c",
            "cityId": "14b76bbb-17aa-43e6-a5b1-8f3b9766b6ea",
            "nameArabic": "حي الفرع",
            "nameEnglish": "Al Fara"
          }
        ]
      },
      {
        "id": "78aa1145-f350-4b0e-8472-5b48df056517",
        "provinceId": "9f89f87d-df70-4b82-a0f9-516d7d158a31",
        "nameArabic": "القنفذة",
        "nameEnglish": "Al Qunfudhah",
        "districts": [
          {
            "id": "1ac1383a-05b0-4338-bc5d-4d0dc4ed5005",
            "cityId": "78aa1145-f350-4b0e-8472-5b48df056517",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "dfa75032-48b4-4d30-ae21-0d6c9f5f4a9e",
            "cityId": "78aa1145-f350-4b0e-8472-5b48df056517",
            "nameArabic": "حي الشاطئ",
            "nameEnglish": "Al Shati"
          },
          {
            "id": "9260ef10-252a-4bf8-ae69-4e11079168b3",
            "cityId": "78aa1145-f350-4b0e-8472-5b48df056517",
            "nameArabic": "حي الشرقية",
            "nameEnglish": "Ash Sharqiyah"
          }
        ]
      },
      {
        "id": "57d08e88-a9e1-4b1e-91a4-8423aebde7ad",
        "provinceId": "9f89f87d-df70-4b82-a0f9-516d7d158a31",
        "nameArabic": "الليث",
        "nameEnglish": "Al Lith",
        "districts": [
          {
            "id": "d16652b6-83b6-4210-8a7a-473d79b53d4e",
            "cityId": "57d08e88-a9e1-4b1e-91a4-8423aebde7ad",
            "nameArabic": "حي العزيزية",
            "nameEnglish": "Al Aziziyah"
          },
          {
            "id": "05cbbde3-c3d3-47c8-b516-6c0a16b62437",
            "cityId": "57d08e88-a9e1-4b1e-91a4-8423aebde7ad",
            "nameArabic": "حي الكورنيش",
            "nameEnglish": "Al Corniche"
          }
        ]
      },
      {
        "id": "fda6e473-7c0a-4fe8-bce3-0124511bfcc5",
        "provinceId": "9f89f87d-df70-4b82-a0f9-516d7d158a31",
        "nameArabic": "خليص",
        "nameEnglish": "Khulais",
        "districts": [
          {
            "id": "e7712d53-251a-414a-a0dd-a33e6b2d0d9a",
            "cityId": "fda6e473-7c0a-4fe8-bce3-0124511bfcc5",
            "nameArabic": "حي غران",
            "nameEnglish": "Gharan"
          },
          {
            "id": "9c14c4cb-a661-4766-b223-36ac1c7f961d",
            "cityId": "fda6e473-7c0a-4fe8-bce3-0124511bfcc5",
            "nameArabic": "حي الدف",
            "nameEnglish": "Ad Doff"
          }
        ]
      }
    ]
  },
  {
    "id": "e87e98d6-ba71-4917-8099-290d299390e0",
    "nameArabic": "المنطقة الشرقية",
    "nameEnglish": "Eastern Province",
    "cities": [
      {
        "id": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
        "provinceId": "e87e98d6-ba71-4917-8099-290d299390e0",
        "nameArabic": "مدينة الدمام",
        "nameEnglish": "Dammam City",
        "districts": [
          {
            "id": "75df53a6-b976-4a24-8f81-fe9f3aa3985f",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي الشاطئ",
            "nameEnglish": "Ash Shati"
          },
          {
            "id": "a1933be1-2f3b-4084-aaa9-87fc973d2265",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي الفاخرية",
            "nameEnglish": "Al Fakhriyah"
          },
          {
            "id": "137dbbc2-4496-4d52-8f82-96bf40f646fe",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي المزروعية",
            "nameEnglish": "Al Mazruiyah"
          },
          {
            "id": "2720f2ba-5cca-440a-a90c-c989e54cbf61",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي طيبة",
            "nameEnglish": "Taybah"
          },
          {
            "id": "73309c1d-ee4d-4c5d-9ddf-c2fec81849e2",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي المنار",
            "nameEnglish": "Al Manar"
          },
          {
            "id": "2de4d0db-7a15-4e0e-b238-54d79f91f349",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي الفيصلية",
            "nameEnglish": "Al Faisaliyah"
          },
          {
            "id": "6ef68ca7-8dd7-4e17-a553-c6b75952a3de",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي النورس",
            "nameEnglish": "An Nawras"
          },
          {
            "id": "97385e10-8088-496e-87ba-ef0831607e69",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي الفردوس",
            "nameEnglish": "Al Fardaws"
          },
          {
            "id": "82f11cb6-32ea-47ad-985a-546ad07b5177",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي ضاحية الملك فهد",
            "nameEnglish": "King Fahd Suburb"
          },
          {
            "id": "125b5bbc-f886-4df9-89b9-b1d6a89d8b1a",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي الندى",
            "nameEnglish": "An Nada"
          },
          {
            "id": "7a24ef96-39c4-4579-99c6-3b0cfb29e679",
            "cityId": "f169e6b6-4f35-4dfd-a8d9-fc2a8d3d449d",
            "nameArabic": "حي غرناطة",
            "nameEnglish": "Gharnatah"
          }
        ]
      },
      {
        "id": "e04eddfe-138b-49ee-8777-70e6a44505f1",
        "provinceId": "e87e98d6-ba71-4917-8099-290d299390e0",
        "nameArabic": "مدينة الخبر",
        "nameEnglish": "Khobar City",
        "districts": [
          {
            "id": "1bf951e6-2e5d-4d5b-bb07-2c0bc041386e",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي الحزام الذهبي",
            "nameEnglish": "Al Hizam Al Thahabi"
          },
          {
            "id": "9822a408-bf14-459a-b311-2167bb38e0c0",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي الحزام الأخضر",
            "nameEnglish": "Al Hizam Al Akhdar"
          },
          {
            "id": "cd45c623-6569-45bb-9a45-717e2c645358",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي الراكة الجنوبية",
            "nameEnglish": "South Rakah"
          },
          {
            "id": "f1952463-7fb7-431b-8dfd-3264ca81e941",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي الكورنيش",
            "nameEnglish": "Al Corniche"
          },
          {
            "id": "47258e29-8d1c-459b-baca-ddc966e36bc0",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي العليا",
            "nameEnglish": "Al Olaya"
          },
          {
            "id": "756f1ab2-c1ee-4fe1-aa24-e53b88033a24",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي الدوحة",
            "nameEnglish": "Ad Dawhah"
          },
          {
            "id": "15e8cd99-da2a-4c67-8662-b69f0059138b",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي العزيزية",
            "nameEnglish": "Al Aziziyah"
          },
          {
            "id": "b2d7c504-3c52-4005-821b-c1514396398c",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي الجسر",
            "nameEnglish": "Al Jisr"
          },
          {
            "id": "452188bc-c046-4251-911b-f2f89981dca5",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي الخزامى",
            "nameEnglish": "Al Khuzama"
          },
          {
            "id": "4cd92b9b-6409-45e8-83ab-f8325e4a78aa",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي العقربية",
            "nameEnglish": "Al Aqrabiyah"
          },
          {
            "id": "916fe440-9fe9-4e94-8131-d79b4ad366a9",
            "cityId": "e04eddfe-138b-49ee-8777-70e6a44505f1",
            "nameArabic": "حي الصواري",
            "nameEnglish": "Al Sawari"
          }
        ]
      },
      {
        "id": "9dc593a5-eb6e-4379-9ed4-79be46db074a",
        "provinceId": "e87e98d6-ba71-4917-8099-290d299390e0",
        "nameArabic": "الظهران",
        "nameEnglish": "Dhahran",
        "districts": [
          {
            "id": "554a5770-dd3e-4057-9135-74d6124015d8",
            "cityId": "9dc593a5-eb6e-4379-9ed4-79be46db074a",
            "nameArabic": "حي الدوحة الشمالية",
            "nameEnglish": "North Dawhah"
          },
          {
            "id": "d5f2d412-439b-4287-8711-da7b7702c4e3",
            "cityId": "9dc593a5-eb6e-4379-9ed4-79be46db074a",
            "nameArabic": "حي القصور",
            "nameEnglish": "Al Qusoor"
          },
          {
            "id": "12e1b159-705e-4a68-bf7d-8966284ca3bb",
            "cityId": "9dc593a5-eb6e-4379-9ed4-79be46db074a",
            "nameArabic": "حي الجامعة",
            "nameEnglish": "Al Jamiah"
          },
          {
            "id": "ac204af7-fad1-491e-8e6c-f3e25336abb3",
            "cityId": "9dc593a5-eb6e-4379-9ed4-79be46db074a",
            "nameArabic": "حي دانة الرامس",
            "nameEnglish": "Danat Al Ramis"
          }
        ]
      },
      {
        "id": "b0573b9d-c283-42c3-b34b-ebc6894bc25d",
        "provinceId": "e87e98d6-ba71-4917-8099-290d299390e0",
        "nameArabic": "الأحساء",
        "nameEnglish": "Al Ahsa",
        "districts": [
          {
            "id": "b9732080-6ef5-481a-9c04-c4a8a754f6f9",
            "cityId": "b0573b9d-c283-42c3-b34b-ebc6894bc25d",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "8318920c-c818-40c0-8c90-6e2e6e49ce5b",
            "cityId": "b0573b9d-c283-42c3-b34b-ebc6894bc25d",
            "nameArabic": "حي المزروع",
            "nameEnglish": "Al Mazru"
          },
          {
            "id": "33a145fc-a424-406c-8009-9ea74ad49b65",
            "cityId": "b0573b9d-c283-42c3-b34b-ebc6894bc25d",
            "nameArabic": "حي الراشدية",
            "nameEnglish": "Al Rashdiyah"
          },
          {
            "id": "8eb14ee4-6c03-452b-a2b6-1d4d735a10a9",
            "cityId": "b0573b9d-c283-42c3-b34b-ebc6894bc25d",
            "nameArabic": "حي الفيصلية",
            "nameEnglish": "Al Faisaliyah"
          },
          {
            "id": "10d927cd-38f5-42c4-ab12-b898a12cd49f",
            "cityId": "b0573b9d-c283-42c3-b34b-ebc6894bc25d",
            "nameArabic": "حي السلمانية",
            "nameEnglish": "As Sulaimaniyah"
          },
          {
            "id": "0be98805-7564-461c-a9b3-201e575aad0c",
            "cityId": "b0573b9d-c283-42c3-b34b-ebc6894bc25d",
            "nameArabic": "حي محاسن",
            "nameEnglish": "Mahasin"
          },
          {
            "id": "f6d8cb4e-4d93-4296-89d7-5b2cce350b48",
            "cityId": "b0573b9d-c283-42c3-b34b-ebc6894bc25d",
            "nameArabic": "حي عين نجم",
            "nameEnglish": "Ain Najm"
          }
        ]
      },
      {
        "id": "7c174ac9-868b-4e20-87e5-8d97485f3049",
        "provinceId": "e87e98d6-ba71-4917-8099-290d299390e0",
        "nameArabic": "الجبيل",
        "nameEnglish": "Jubail",
        "districts": [
          {
            "id": "a80b02c1-d5f0-4384-9e02-1a988d70fb6e",
            "cityId": "7c174ac9-868b-4e20-87e5-8d97485f3049",
            "nameArabic": "حي الفردوس",
            "nameEnglish": "Al Fardaws"
          },
          {
            "id": "69bf3053-60d5-4981-b7d9-5bddb74656e9",
            "cityId": "7c174ac9-868b-4e20-87e5-8d97485f3049",
            "nameArabic": "حي الفيحاء",
            "nameEnglish": "Al Fayha"
          },
          {
            "id": "493fa12c-4b6e-418e-a588-1a8c97eecb74",
            "cityId": "7c174ac9-868b-4e20-87e5-8d97485f3049",
            "nameArabic": "حي نجد",
            "nameEnglish": "Najd"
          },
          {
            "id": "a47fefed-99f2-4b5e-8090-272503a2a67a",
            "cityId": "7c174ac9-868b-4e20-87e5-8d97485f3049",
            "nameArabic": "حي الدانة",
            "nameEnglish": "Al Danah"
          },
          {
            "id": "e3230924-00de-4e61-b7c7-248e005a18f9",
            "cityId": "7c174ac9-868b-4e20-87e5-8d97485f3049",
            "nameArabic": "حي الحويلات",
            "nameEnglish": "Al Huwailat"
          },
          {
            "id": "d6612ae5-1f59-42a2-a585-a41c2651ef2f",
            "cityId": "7c174ac9-868b-4e20-87e5-8d97485f3049",
            "nameArabic": "حي جلمودة",
            "nameEnglish": "Jalmudah"
          },
          {
            "id": "c8d95116-5d7a-4eec-b7a8-2588eba3901a",
            "cityId": "7c174ac9-868b-4e20-87e5-8d97485f3049",
            "nameArabic": "حي دارين",
            "nameEnglish": "Dareen"
          }
        ]
      },
      {
        "id": "e22459b4-1544-49db-8bea-8b75632ac78f",
        "provinceId": "e87e98d6-ba71-4917-8099-290d299390e0",
        "nameArabic": "القطيف",
        "nameEnglish": "Qatif",
        "districts": [
          {
            "id": "e1680a45-acb2-4e8d-82cc-9c00c5317383",
            "cityId": "e22459b4-1544-49db-8bea-8b75632ac78f",
            "nameArabic": "حي سيهات",
            "nameEnglish": "Saihat"
          },
          {
            "id": "d357c828-36fc-4b77-a4dc-b38f6635357c",
            "cityId": "e22459b4-1544-49db-8bea-8b75632ac78f",
            "nameArabic": "حي تاروت",
            "nameEnglish": "Tarout"
          },
          {
            "id": "b990efbe-3b91-40f9-bba8-fb8a0aed8c7d",
            "cityId": "e22459b4-1544-49db-8bea-8b75632ac78f",
            "nameArabic": "حي عنك",
            "nameEnglish": "Inak"
          },
          {
            "id": "d08a16e6-0cb9-4559-a8aa-9c4d4b3f9293",
            "cityId": "e22459b4-1544-49db-8bea-8b75632ac78f",
            "nameArabic": "حي المجيدية",
            "nameEnglish": "Al Majeediyah"
          },
          {
            "id": "927115dc-7483-4f0a-aeaf-a7ba3d9887e6",
            "cityId": "e22459b4-1544-49db-8bea-8b75632ac78f",
            "nameArabic": "حي الشاطئ",
            "nameEnglish": "Ash Shati"
          },
          {
            "id": "c0416122-f337-4728-ba4e-fd41345e2ad9",
            "cityId": "e22459b4-1544-49db-8bea-8b75632ac78f",
            "nameArabic": "حي الناصرة",
            "nameEnglish": "An Nasiriyah"
          }
        ]
      },
      {
        "id": "6a95d8d0-3d69-43e9-a644-db854d4b5678",
        "provinceId": "e87e98d6-ba71-4917-8099-290d299390e0",
        "nameArabic": "حفر الباطن",
        "nameEnglish": "Hafar Al Batin",
        "districts": [
          {
            "id": "f589a323-c17d-44a0-b52a-71bd8aa46c7d",
            "cityId": "6a95d8d0-3d69-43e9-a644-db854d4b5678",
            "nameArabic": "حي البلدية",
            "nameEnglish": "Al Baladiyah"
          },
          {
            "id": "8f4e9a46-e3aa-4d15-9be5-16d9ee722e3d",
            "cityId": "6a95d8d0-3d69-43e9-a644-db854d4b5678",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "8b9dfdb6-9cce-450e-ba6b-4dc947e76c36",
            "cityId": "6a95d8d0-3d69-43e9-a644-db854d4b5678",
            "nameArabic": "حي الرابية",
            "nameEnglish": "Al Rabiyah"
          },
          {
            "id": "e033e237-0c65-44fa-92a2-90e81d26dbf1",
            "cityId": "6a95d8d0-3d69-43e9-a644-db854d4b5678",
            "nameArabic": "حي التلال",
            "nameEnglish": "Al Tilal"
          },
          {
            "id": "f0bc6cc2-d8b8-4df4-a6b2-73e5b4962ae2",
            "cityId": "6a95d8d0-3d69-43e9-a644-db854d4b5678",
            "nameArabic": "حي الربوة",
            "nameEnglish": "Al Rabwah"
          }
        ]
      },
      {
        "id": "02c68fce-012b-4618-a05c-37d7f91c5e6c",
        "provinceId": "e87e98d6-ba71-4917-8099-290d299390e0",
        "nameArabic": "الخفجي",
        "nameEnglish": "Khafji",
        "districts": [
          {
            "id": "c6317b02-66c7-4875-856a-d5442d72e5e1",
            "cityId": "02c68fce-012b-4618-a05c-37d7f91c5e6c",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "3b12126e-4f9f-4ce4-bdb7-88a912b9ed8b",
            "cityId": "02c68fce-012b-4618-a05c-37d7f91c5e6c",
            "nameArabic": "حي العزيزية",
            "nameEnglish": "Al Aziziyah"
          },
          {
            "id": "7f79cbc7-d906-47b7-9bfa-6c0b133ee093",
            "cityId": "02c68fce-012b-4618-a05c-37d7f91c5e6c",
            "nameArabic": "حي الفيصلية",
            "nameEnglish": "Al Faisaliyah"
          }
        ]
      },
      {
        "id": "52e8cfb9-268e-4fc9-bce2-24e9776799c0",
        "provinceId": "e87e98d6-ba71-4917-8099-290d299390e0",
        "nameArabic": "رأس تنورة",
        "nameEnglish": "Ras Tanura",
        "districts": [
          {
            "id": "f0695a46-5c51-4be4-a0e7-6a3bdc22f80b",
            "cityId": "52e8cfb9-268e-4fc9-bce2-24e9776799c0",
            "nameArabic": "حي الدانة",
            "nameEnglish": "Al Danah"
          },
          {
            "id": "b848c359-98e6-476e-8982-a26c5470c3f1",
            "cityId": "52e8cfb9-268e-4fc9-bce2-24e9776799c0",
            "nameArabic": "حي النرجس",
            "nameEnglish": "An Narjis"
          },
          {
            "id": "2702b228-7051-4df7-8189-9f0be1378b92",
            "cityId": "52e8cfb9-268e-4fc9-bce2-24e9776799c0",
            "nameArabic": "حي الفيحاء",
            "nameEnglish": "Al Fayha"
          }
        ]
      }
    ]
  },
  {
    "id": "f5e11c5a-4740-481a-b2c0-0b96da1130ee",
    "nameArabic": "منطقة المدينة المنورة",
    "nameEnglish": "Madinah Province",
    "cities": [
      {
        "id": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
        "provinceId": "f5e11c5a-4740-481a-b2c0-0b96da1130ee",
        "nameArabic": "المدينة المنورة",
        "nameEnglish": "Madinah",
        "districts": [
          {
            "id": "69f2b119-de42-4080-8b4e-01031ac12c4a",
            "cityId": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
            "nameArabic": "حي العريض",
            "nameEnglish": "Al Uraydh"
          },
          {
            "id": "8127edd2-d466-4c02-b866-35dc7d82fbb1",
            "cityId": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
            "nameArabic": "حي مذينب",
            "nameEnglish": "Muthinab"
          },
          {
            "id": "efcca7ea-c074-4790-89dc-e634bbf44fff",
            "cityId": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "15ba6431-2d88-429a-afdd-a505c9207186",
            "cityId": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
            "nameArabic": "حي الرانوناء",
            "nameEnglish": "Ar Ranuna"
          },
          {
            "id": "fb624fa7-a527-483c-bf18-4c8accf5c856",
            "cityId": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
            "nameArabic": "حي قباء",
            "nameEnglish": "Quba"
          },
          {
            "id": "95c4ce97-8220-437b-9c9c-cd37c636a185",
            "cityId": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
            "nameArabic": "حي السلام",
            "nameEnglish": "As Salam"
          },
          {
            "id": "7e2c6975-0815-424a-aa54-1f5de2da87f2",
            "cityId": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
            "nameArabic": "حي الدفاع",
            "nameEnglish": "Ad Difa"
          },
          {
            "id": "c4c4a9a6-996f-4b1c-9219-d13970735ce9",
            "cityId": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
            "nameArabic": "حي القصواء",
            "nameEnglish": "Al Qaswa"
          },
          {
            "id": "0c9c3b1e-2c38-444b-b864-7016e462389b",
            "cityId": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
            "nameArabic": "حي شوران",
            "nameEnglish": "Shawran"
          },
          {
            "id": "f6aa5900-1262-4916-b158-bc2fe2186ae7",
            "cityId": "c60d1b22-3cc4-4411-8272-13e696e8f73b",
            "nameArabic": "حي العزيزية",
            "nameEnglish": "Al Aziziyah"
          }
        ]
      },
      {
        "id": "fd2e47eb-2eaf-436f-a254-06a666db9b72",
        "provinceId": "f5e11c5a-4740-481a-b2c0-0b96da1130ee",
        "nameArabic": "ينبع",
        "nameEnglish": "Yanbu",
        "districts": [
          {
            "id": "b029d9d3-8925-41fd-aaca-e1f1ce737ffa",
            "cityId": "fd2e47eb-2eaf-436f-a254-06a666db9b72",
            "nameArabic": "حي ينبع البحر",
            "nameEnglish": "Yanbu Al Bahr"
          },
          {
            "id": "fdd16856-80b4-4d79-a773-67f43712c120",
            "cityId": "fd2e47eb-2eaf-436f-a254-06a666db9b72",
            "nameArabic": "حي ينبع الصناعية",
            "nameEnglish": "Yanbu Al Sinaiyah"
          },
          {
            "id": "718dea4c-582b-4e37-b71b-902242ddeb31",
            "cityId": "fd2e47eb-2eaf-436f-a254-06a666db9b72",
            "nameArabic": "حي الشاطئ",
            "nameEnglish": "Ash Shati"
          },
          {
            "id": "fa3c5910-0f8b-4be3-9828-bf1b67b2ffdd",
            "cityId": "fd2e47eb-2eaf-436f-a254-06a666db9b72",
            "nameArabic": "حي السميري",
            "nameEnglish": "Al Samiri"
          },
          {
            "id": "fe33a19f-607b-4c37-a244-757824edda53",
            "cityId": "fd2e47eb-2eaf-436f-a254-06a666db9b72",
            "nameArabic": "حي الصريف",
            "nameEnglish": "Al Sareef"
          }
        ]
      },
      {
        "id": "b96ae5e3-c582-4a26-b9e6-16f7457c63e1",
        "provinceId": "f5e11c5a-4740-481a-b2c0-0b96da1130ee",
        "nameArabic": "العلا",
        "nameEnglish": "AlUla",
        "districts": [
          {
            "id": "7f3406d7-9084-4fde-8e45-35e91aa2b37e",
            "cityId": "b96ae5e3-c582-4a26-b9e6-16f7457c63e1",
            "nameArabic": "حي الصخيرات",
            "nameEnglish": "Al Sakhayrat"
          },
          {
            "id": "4348f26c-798f-48ec-945f-c650190113ea",
            "cityId": "b96ae5e3-c582-4a26-b9e6-16f7457c63e1",
            "nameArabic": "حي المنشية",
            "nameEnglish": "Al Manshiyah"
          },
          {
            "id": "205d6757-7096-4fc4-8edb-7ce25243a630",
            "cityId": "b96ae5e3-c582-4a26-b9e6-16f7457c63e1",
            "nameArabic": "حي العزيزية",
            "nameEnglish": "Al Aziziyah"
          }
        ]
      },
      {
        "id": "43c1835b-b6e7-469c-a37d-6304db19496b",
        "provinceId": "f5e11c5a-4740-481a-b2c0-0b96da1130ee",
        "nameArabic": "بدر",
        "nameEnglish": "Badr",
        "districts": [
          {
            "id": "9f675756-065f-40c6-8c85-d0f06d099977",
            "cityId": "43c1835b-b6e7-469c-a37d-6304db19496b",
            "nameArabic": "حي الغزوة",
            "nameEnglish": "Al Ghazwah"
          },
          {
            "id": "c55b5648-e7de-455b-a0ac-ae08747635b5",
            "cityId": "43c1835b-b6e7-469c-a37d-6304db19496b",
            "nameArabic": "حي السلام",
            "nameEnglish": "As Salam"
          }
        ]
      }
    ]
  },
  {
    "id": "7061d68c-e388-4473-a861-160ebcf045d7",
    "nameArabic": "منطقة القصيم",
    "nameEnglish": "Qassim Province",
    "cities": [
      {
        "id": "f37e24f6-a1e7-4520-84b2-842c556d3b8c",
        "provinceId": "7061d68c-e388-4473-a861-160ebcf045d7",
        "nameArabic": "بريدة",
        "nameEnglish": "Buraidah",
        "districts": [
          {
            "id": "78693702-57e2-4c82-9aa1-0d7adbc03183",
            "cityId": "f37e24f6-a1e7-4520-84b2-842c556d3b8c",
            "nameArabic": "حي الإسكان",
            "nameEnglish": "Al Iskan"
          },
          {
            "id": "6626d6d0-977c-4a4e-b9ef-6b3502a1efac",
            "cityId": "f37e24f6-a1e7-4520-84b2-842c556d3b8c",
            "nameArabic": "حي الصفراء",
            "nameEnglish": "Al Safra"
          },
          {
            "id": "11f6db83-9a12-4d7e-9f2a-f878c11390c9",
            "cityId": "f37e24f6-a1e7-4520-84b2-842c556d3b8c",
            "nameArabic": "حي المنتزه",
            "nameEnglish": "Al Muntazah"
          },
          {
            "id": "439d810d-2077-4bfa-a3bd-a124a5f37e3a",
            "cityId": "f37e24f6-a1e7-4520-84b2-842c556d3b8c",
            "nameArabic": "حي الريان",
            "nameEnglish": "Al Rayyan"
          },
          {
            "id": "1110d64f-ba02-4c8c-be74-f54aad13a06d",
            "cityId": "f37e24f6-a1e7-4520-84b2-842c556d3b8c",
            "nameArabic": "حي النهضة",
            "nameEnglish": "An Nahdah"
          },
          {
            "id": "9674ef37-63ff-49ed-a507-6eed375e3801",
            "cityId": "f37e24f6-a1e7-4520-84b2-842c556d3b8c",
            "nameArabic": "حي الفايزية",
            "nameEnglish": "Al Fayziyah"
          },
          {
            "id": "a1168ae3-dd9f-4f8e-843a-2b020fa94db2",
            "cityId": "f37e24f6-a1e7-4520-84b2-842c556d3b8c",
            "nameArabic": "حي الضاحي",
            "nameEnglish": "Ad Dahi"
          }
        ]
      },
      {
        "id": "68d34af8-efe2-4061-8617-d76d440d8b3b",
        "provinceId": "7061d68c-e388-4473-a861-160ebcf045d7",
        "nameArabic": "عنيزة",
        "nameEnglish": "Unaizah",
        "districts": [
          {
            "id": "4b09aa6b-10f9-47a9-a457-e743210b89ce",
            "cityId": "68d34af8-efe2-4061-8617-d76d440d8b3b",
            "nameArabic": "حي الفاخرية",
            "nameEnglish": "Al Fakhriyah"
          },
          {
            "id": "363e3e2b-23f1-4282-87a5-c0e38fe67cbb",
            "cityId": "68d34af8-efe2-4061-8617-d76d440d8b3b",
            "nameArabic": "حي المروة",
            "nameEnglish": "Al Marwah"
          },
          {
            "id": "6473f651-b09e-4ebd-b9a4-409a7d011fa9",
            "cityId": "68d34af8-efe2-4061-8617-d76d440d8b3b",
            "nameArabic": "حي الأشرفية",
            "nameEnglish": "Al Ashrafiyah"
          },
          {
            "id": "d94ea1d2-d263-465f-8303-c1eec0a44e86",
            "cityId": "68d34af8-efe2-4061-8617-d76d440d8b3b",
            "nameArabic": "حي القادسية",
            "nameEnglish": "Al Qadisiyah"
          },
          {
            "id": "8078e4cf-fd92-45e8-a181-1e020540fbaf",
            "cityId": "68d34af8-efe2-4061-8617-d76d440d8b3b",
            "nameArabic": "حي الريان",
            "nameEnglish": "Al Rayyan"
          }
        ]
      },
      {
        "id": "277f13e6-132b-4ce9-83cb-3691e91b3a73",
        "provinceId": "7061d68c-e388-4473-a861-160ebcf045d7",
        "nameArabic": "الرس",
        "nameEnglish": "Ar Rass",
        "districts": [
          {
            "id": "d6b11a54-a9be-4c49-ba5d-9b63b9f1bdd1",
            "cityId": "277f13e6-132b-4ce9-83cb-3691e91b3a73",
            "nameArabic": "حي الحزم",
            "nameEnglish": "Al Hazm"
          },
          {
            "id": "739f1d31-c03c-4358-8f2e-f13d01016eba",
            "cityId": "277f13e6-132b-4ce9-83cb-3691e91b3a73",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Ar Rawdah"
          },
          {
            "id": "48e73647-2c76-4d63-a062-e33750774aed",
            "cityId": "277f13e6-132b-4ce9-83cb-3691e91b3a73",
            "nameArabic": "حي اليرموك",
            "nameEnglish": "Al Yarmuk"
          }
        ]
      },
      {
        "id": "906dc39c-df66-4457-8af0-dd8c66ecc840",
        "provinceId": "7061d68c-e388-4473-a861-160ebcf045d7",
        "nameArabic": "البكيرية",
        "nameEnglish": "Al Bukayriyah",
        "districts": [
          {
            "id": "8783d261-4fac-4f1b-ae4e-612743f2d72b",
            "cityId": "906dc39c-df66-4457-8af0-dd8c66ecc840",
            "nameArabic": "حي النهضة",
            "nameEnglish": "An Nahdah"
          },
          {
            "id": "7cfe97dd-cb14-405a-8246-b9095bfe3e7b",
            "cityId": "906dc39c-df66-4457-8af0-dd8c66ecc840",
            "nameArabic": "حي الربوة",
            "nameEnglish": "Al Rabwah"
          }
        ]
      },
      {
        "id": "d48c2c6f-2cce-439b-b206-410a43ff3262",
        "provinceId": "7061d68c-e388-4473-a861-160ebcf045d7",
        "nameArabic": "المذنب",
        "nameEnglish": "Al Midhnab",
        "districts": [
          {
            "id": "5ecd7873-51a3-46ca-9635-39e5300646db",
            "cityId": "d48c2c6f-2cce-439b-b206-410a43ff3262",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "137dbfd4-b823-42d2-963b-4afa347bade3",
            "cityId": "d48c2c6f-2cce-439b-b206-410a43ff3262",
            "nameArabic": "حي الصالحية",
            "nameEnglish": "As Salihiyah"
          }
        ]
      }
    ]
  },
  {
    "id": "dc5925c7-cdb1-4a1b-b1c9-ed336f55cb76",
    "nameArabic": "منطقة عسير",
    "nameEnglish": "Asir Province",
    "cities": [
      {
        "id": "f465b48b-0b9a-4bfa-be65-90d5b761d419",
        "provinceId": "dc5925c7-cdb1-4a1b-b1c9-ed336f55cb76",
        "nameArabic": "أبها",
        "nameEnglish": "Abha",
        "districts": [
          {
            "id": "fdaab520-495f-4cbc-8022-a1ed186012d5",
            "cityId": "f465b48b-0b9a-4bfa-be65-90d5b761d419",
            "nameArabic": "حي المفتاحة",
            "nameEnglish": "Al Muftaha"
          },
          {
            "id": "a2ba6c1a-43f9-494f-a731-d760fa126e6f",
            "cityId": "f465b48b-0b9a-4bfa-be65-90d5b761d419",
            "nameArabic": "حي المنسك",
            "nameEnglish": "Al Mansak"
          },
          {
            "id": "399af5a6-9748-419e-bb15-843bce35d308",
            "cityId": "f465b48b-0b9a-4bfa-be65-90d5b761d419",
            "nameArabic": "حي الضباب",
            "nameEnglish": "Ad Dabab"
          },
          {
            "id": "06c5eb4c-62ae-4162-bd36-53c2719cea67",
            "cityId": "f465b48b-0b9a-4bfa-be65-90d5b761d419",
            "nameArabic": "حي الموظفين",
            "nameEnglish": "Al Muwazzafeen"
          },
          {
            "id": "2d7ba67a-9a28-4787-ac83-2b0b1a0f1ae9",
            "cityId": "f465b48b-0b9a-4bfa-be65-90d5b761d419",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "b49dd606-61f0-4500-9d89-c0f37cd84eb6",
            "cityId": "f465b48b-0b9a-4bfa-be65-90d5b761d419",
            "nameArabic": "حي الورود",
            "nameEnglish": "Al Wurud"
          },
          {
            "id": "8c23e2cd-71c3-40c6-8ab9-c6e354a9569c",
            "cityId": "f465b48b-0b9a-4bfa-be65-90d5b761d419",
            "nameArabic": "حي السد",
            "nameEnglish": "As Sadd"
          }
        ]
      },
      {
        "id": "51798ace-b424-45a1-8535-d834f2b844c1",
        "provinceId": "dc5925c7-cdb1-4a1b-b1c9-ed336f55cb76",
        "nameArabic": "خميس مشيط",
        "nameEnglish": "Khamis Mushait",
        "districts": [
          {
            "id": "8373b32a-32e0-4bd1-b073-29677b3b29ef",
            "cityId": "51798ace-b424-45a1-8535-d834f2b844c1",
            "nameArabic": "حي الموسى",
            "nameEnglish": "Al Mousa"
          },
          {
            "id": "6aa1e1e3-0184-4757-808a-72d2dcd44e1a",
            "cityId": "51798ace-b424-45a1-8535-d834f2b844c1",
            "nameArabic": "حي الرصراص",
            "nameEnglish": "Ar Rasras"
          },
          {
            "id": "c8b7213c-8bd2-4466-8584-8afecf0bf585",
            "cityId": "51798ace-b424-45a1-8535-d834f2b844c1",
            "nameArabic": "حي حسام",
            "nameEnglish": "Husam"
          },
          {
            "id": "71c9d223-f198-4dae-bedb-09e4484626d4",
            "cityId": "51798ace-b424-45a1-8535-d834f2b844c1",
            "nameArabic": "حي الصقور",
            "nameEnglish": "Al Suqoor"
          },
          {
            "id": "ea4f2c4c-b210-4ef5-a6cb-83203ef60092",
            "cityId": "51798ace-b424-45a1-8535-d834f2b844c1",
            "nameArabic": "حي أم سرار",
            "nameEnglish": "Umm Sarar"
          }
        ]
      },
      {
        "id": "faa1df9c-1871-40ed-9773-e47d9b6f8d59",
        "provinceId": "dc5925c7-cdb1-4a1b-b1c9-ed336f55cb76",
        "nameArabic": "محايل عسير",
        "nameEnglish": "Muhayil",
        "districts": [
          {
            "id": "2ab1e015-c71f-45d4-acf4-1b9364be6fd4",
            "cityId": "faa1df9c-1871-40ed-9773-e47d9b6f8d59",
            "nameArabic": "حي الحيلة",
            "nameEnglish": "Al Heelah"
          },
          {
            "id": "6054feb3-926a-4556-a703-a84af0af5f93",
            "cityId": "faa1df9c-1871-40ed-9773-e47d9b6f8d59",
            "nameArabic": "حي الضرس",
            "nameEnglish": "Ad Dirs"
          },
          {
            "id": "fea1b929-f2e7-4756-ac46-1599ec980adf",
            "cityId": "faa1df9c-1871-40ed-9773-e47d9b6f8d59",
            "nameArabic": "حي النزهة",
            "nameEnglish": "An Nuzhah"
          }
        ]
      },
      {
        "id": "e4c390b1-505a-4f84-8017-e3a362d1b503",
        "provinceId": "dc5925c7-cdb1-4a1b-b1c9-ed336f55cb76",
        "nameArabic": "بيشة",
        "nameEnglish": "Bisha",
        "districts": [
          {
            "id": "a63e518f-6066-45a9-9d0f-3d3061b48b5f",
            "cityId": "e4c390b1-505a-4f84-8017-e3a362d1b503",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "8df13ecc-d916-441e-9c22-cab8694f8f5f",
            "cityId": "e4c390b1-505a-4f84-8017-e3a362d1b503",
            "nameArabic": "حي الفهد",
            "nameEnglish": "Al Fahad"
          },
          {
            "id": "b659eda8-55fc-4715-af87-ae1067a6a624",
            "cityId": "e4c390b1-505a-4f84-8017-e3a362d1b503",
            "nameArabic": "حي الخزامى",
            "nameEnglish": "Al Khuzama"
          }
        ]
      },
      {
        "id": "8a3e8354-9b07-4917-bb56-cf3c1d132c7e",
        "provinceId": "dc5925c7-cdb1-4a1b-b1c9-ed336f55cb76",
        "nameArabic": "أحد رفيدة",
        "nameEnglish": "Ahad Rafidah",
        "districts": [
          {
            "id": "f0162206-88bd-418e-aa9e-55eb269377f3",
            "cityId": "8a3e8354-9b07-4917-bb56-cf3c1d132c7e",
            "nameArabic": "حي السلام",
            "nameEnglish": "As Salam"
          },
          {
            "id": "30021b6d-6377-4b58-a515-cbe2ffaac587",
            "cityId": "8a3e8354-9b07-4917-bb56-cf3c1d132c7e",
            "nameArabic": "حي العزيزية",
            "nameEnglish": "Al Aziziyah"
          }
        ]
      },
      {
        "id": "30fd3bb4-36a7-462c-9a5d-e2ba6cb40c7e",
        "provinceId": "dc5925c7-cdb1-4a1b-b1c9-ed336f55cb76",
        "nameArabic": "النماص",
        "nameEnglish": "Al Namas",
        "districts": [
          {
            "id": "4f7d6243-7f58-4dbe-88fc-400083c07cfa",
            "cityId": "30fd3bb4-36a7-462c-9a5d-e2ba6cb40c7e",
            "nameArabic": "حي السلام",
            "nameEnglish": "As Salam"
          },
          {
            "id": "c8461399-098d-4e51-b9ed-01e40a408c4e",
            "cityId": "30fd3bb4-36a7-462c-9a5d-e2ba6cb40c7e",
            "nameArabic": "حي النزهة",
            "nameEnglish": "An Nuzhah"
          }
        ]
      }
    ]
  },
  {
    "id": "c1a8537e-87ab-43a0-b418-130a2d8b4c21",
    "nameArabic": "منطقة تبوك",
    "nameEnglish": "Tabuk Province",
    "cities": [
      {
        "id": "5b2080b9-53d0-401b-9ca2-2a85273d1fce",
        "provinceId": "c1a8537e-87ab-43a0-b418-130a2d8b4c21",
        "nameArabic": "تبوك",
        "nameEnglish": "Tabuk",
        "districts": [
          {
            "id": "dc12a9d3-64ea-4351-bf13-6d40117c9209",
            "cityId": "5b2080b9-53d0-401b-9ca2-2a85273d1fce",
            "nameArabic": "حي العليا",
            "nameEnglish": "Al Olaya"
          },
          {
            "id": "2807cdaa-a8bc-4500-a1f5-62c1f1f93fdc",
            "cityId": "5b2080b9-53d0-401b-9ca2-2a85273d1fce",
            "nameArabic": "حي المروج",
            "nameEnglish": "Al Muruj"
          },
          {
            "id": "fb53cb23-6864-4beb-b2fc-f14c16d4421d",
            "cityId": "5b2080b9-53d0-401b-9ca2-2a85273d1fce",
            "nameArabic": "حي الورود",
            "nameEnglish": "Al Wurud"
          },
          {
            "id": "7ccc26b8-c77c-4f4a-9f98-b14e5ed6ee94",
            "cityId": "5b2080b9-53d0-401b-9ca2-2a85273d1fce",
            "nameArabic": "حي السعادة",
            "nameEnglish": "As Saadah"
          },
          {
            "id": "9bfa9673-a659-4f96-bbfc-cca5b5d53c51",
            "cityId": "5b2080b9-53d0-401b-9ca2-2a85273d1fce",
            "nameArabic": "حي النهضة",
            "nameEnglish": "An Nahdah"
          },
          {
            "id": "9ffed03c-44d9-403f-a217-7464beb1daaa",
            "cityId": "5b2080b9-53d0-401b-9ca2-2a85273d1fce",
            "nameArabic": "حي الحمراء",
            "nameEnglish": "Al Hamra"
          }
        ]
      },
      {
        "id": "2e817147-35d7-4c82-8f3a-6bc5850516bc",
        "provinceId": "c1a8537e-87ab-43a0-b418-130a2d8b4c21",
        "nameArabic": "ضباء",
        "nameEnglish": "Duba",
        "districts": [
          {
            "id": "679e9a11-1f16-40bb-a179-cca1c26352cb",
            "cityId": "2e817147-35d7-4c82-8f3a-6bc5850516bc",
            "nameArabic": "حي الساحل",
            "nameEnglish": "As Sahil"
          },
          {
            "id": "45210afe-bd6f-4328-b374-bd54d2890c66",
            "cityId": "2e817147-35d7-4c82-8f3a-6bc5850516bc",
            "nameArabic": "حي المقيطع",
            "nameEnglish": "Al Muqayti"
          }
        ]
      },
      {
        "id": "56d8d4a6-da72-4aa2-a7ca-7a79a45381d5",
        "provinceId": "c1a8537e-87ab-43a0-b418-130a2d8b4c21",
        "nameArabic": "أملج",
        "nameEnglish": "Umluj",
        "districts": [
          {
            "id": "930ca0ca-c7c8-4d60-aebf-4f9a6ce5466f",
            "cityId": "56d8d4a6-da72-4aa2-a7ca-7a79a45381d5",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Ar Rawdah"
          },
          {
            "id": "e9a219b0-34cf-4391-9ff7-965672cfc9e2",
            "cityId": "56d8d4a6-da72-4aa2-a7ca-7a79a45381d5",
            "nameArabic": "حي المرجان",
            "nameEnglish": "Al Murjan"
          }
        ]
      },
      {
        "id": "7ab0537e-bf57-43cc-92f2-eac5fbd78cda",
        "provinceId": "c1a8537e-87ab-43a0-b418-130a2d8b4c21",
        "nameArabic": "الوجه",
        "nameEnglish": "Al Wajh",
        "districts": [
          {
            "id": "20980c28-2a62-4cc2-9fd0-6ceb2b5f6c3d",
            "cityId": "7ab0537e-bf57-43cc-92f2-eac5fbd78cda",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "99d7e61a-570d-41c6-85b0-fae60ad150c3",
            "cityId": "7ab0537e-bf57-43cc-92f2-eac5fbd78cda",
            "nameArabic": "حي المنشية",
            "nameEnglish": "Al Manshiyah"
          }
        ]
      }
    ]
  },
  {
    "id": "846cd26d-4083-41f4-b775-46fc5f5eedce",
    "nameArabic": "منطقة حائل",
    "nameEnglish": "Hail Province",
    "cities": [
      {
        "id": "2d1eef37-d94a-46f2-a704-1c8fa8343574",
        "provinceId": "846cd26d-4083-41f4-b775-46fc5f5eedce",
        "nameArabic": "حائل",
        "nameEnglish": "Hail",
        "districts": [
          {
            "id": "1783f868-da58-4db2-9173-cc9f3de18518",
            "cityId": "2d1eef37-d94a-46f2-a704-1c8fa8343574",
            "nameArabic": "حي النقرة",
            "nameEnglish": "An Nuqrah"
          },
          {
            "id": "cc1cac64-8022-4721-aaee-6259a438bb8d",
            "cityId": "2d1eef37-d94a-46f2-a704-1c8fa8343574",
            "nameArabic": "حي الوسيطاء",
            "nameEnglish": "Al Wasita"
          },
          {
            "id": "62e88c90-9e31-476e-ae64-dea7ea5f9341",
            "cityId": "2d1eef37-d94a-46f2-a704-1c8fa8343574",
            "nameArabic": "حي صديان",
            "nameEnglish": "Sadyan"
          },
          {
            "id": "5be5d17a-4d62-43e9-a5b7-e025ce2e43f7",
            "cityId": "2d1eef37-d94a-46f2-a704-1c8fa8343574",
            "nameArabic": "حي الجامعيين",
            "nameEnglish": "Al Jamiyyin"
          },
          {
            "id": "6aaab994-11d1-42b7-b9a6-3738689c5ccf",
            "cityId": "2d1eef37-d94a-46f2-a704-1c8fa8343574",
            "nameArabic": "حي الخزامى",
            "nameEnglish": "Al Khuzama"
          },
          {
            "id": "8481b2a5-966c-4a2a-9146-5497ab8759d0",
            "cityId": "2d1eef37-d94a-46f2-a704-1c8fa8343574",
            "nameArabic": "حي أجا",
            "nameEnglish": "Aja"
          }
        ]
      },
      {
        "id": "b80aad5c-615e-416a-91d9-e029405f8bbc",
        "provinceId": "846cd26d-4083-41f4-b775-46fc5f5eedce",
        "nameArabic": "بقعاء",
        "nameEnglish": "Baq'aa",
        "districts": [
          {
            "id": "e877327e-f93c-403d-aa8e-e2385e26eddf",
            "cityId": "b80aad5c-615e-416a-91d9-e029405f8bbc",
            "nameArabic": "حي اللويش",
            "nameEnglish": "Al Luwaysh"
          },
          {
            "id": "7f9c8eb1-ca00-4bf1-963d-05f64e540413",
            "cityId": "b80aad5c-615e-416a-91d9-e029405f8bbc",
            "nameArabic": "حي الصالحية",
            "nameEnglish": "As Salihiyah"
          }
        ]
      }
    ]
  },
  {
    "id": "da4437f9-8272-4090-ba78-2725029a1492",
    "nameArabic": "منطقة جازان",
    "nameEnglish": "Jazan Province",
    "cities": [
      {
        "id": "3f0a102c-e8ce-4b01-9ac8-e0fc002a042c",
        "provinceId": "da4437f9-8272-4090-ba78-2725029a1492",
        "nameArabic": "جازان",
        "nameEnglish": "Jazan",
        "districts": [
          {
            "id": "231edd8d-b1fc-435c-a86f-66eb78040d55",
            "cityId": "3f0a102c-e8ce-4b01-9ac8-e0fc002a042c",
            "nameArabic": "حي الشاطئ",
            "nameEnglish": "Ash Shati"
          },
          {
            "id": "0d90dff2-5538-41a1-aeca-ed334d2f58bc",
            "cityId": "3f0a102c-e8ce-4b01-9ac8-e0fc002a042c",
            "nameArabic": "حي الصفا",
            "nameEnglish": "Al Safa"
          },
          {
            "id": "9aaba126-5253-4864-8b0e-dfc589802d34",
            "cityId": "3f0a102c-e8ce-4b01-9ac8-e0fc002a042c",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Ar Rawdah"
          },
          {
            "id": "ba748e28-8abf-4446-9142-be9596b47902",
            "cityId": "3f0a102c-e8ce-4b01-9ac8-e0fc002a042c",
            "nameArabic": "حي السويس",
            "nameEnglish": "As Suways"
          },
          {
            "id": "6f050249-57cd-4a4e-ab2e-cc457ca886e0",
            "cityId": "3f0a102c-e8ce-4b01-9ac8-e0fc002a042c",
            "nameArabic": "حي المرجان",
            "nameEnglish": "Al Murjan"
          }
        ]
      },
      {
        "id": "4221e655-6c75-46f0-ae1d-2dcdd17d7b02",
        "provinceId": "da4437f9-8272-4090-ba78-2725029a1492",
        "nameArabic": "صبيا",
        "nameEnglish": "Sabya",
        "districts": [
          {
            "id": "67196432-ecfa-4ceb-a82d-c2efe4d09252",
            "cityId": "4221e655-6c75-46f0-ae1d-2dcdd17d7b02",
            "nameArabic": "حي الظبية",
            "nameEnglish": "Adh Dhabiyah"
          },
          {
            "id": "078d76ab-51d9-4f91-98b1-54053dd67a7d",
            "cityId": "4221e655-6c75-46f0-ae1d-2dcdd17d7b02",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          }
        ]
      },
      {
        "id": "d4873730-fc0b-4ae0-8693-6837deb41beb",
        "provinceId": "da4437f9-8272-4090-ba78-2725029a1492",
        "nameArabic": "أبو عريش",
        "nameEnglish": "Abu Arish",
        "districts": [
          {
            "id": "08e7c129-f560-4b16-87e6-0588c10169de",
            "cityId": "d4873730-fc0b-4ae0-8693-6837deb41beb",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Ar Rawdah"
          },
          {
            "id": "ef0821a0-9504-4276-9c5c-90315d2b1852",
            "cityId": "d4873730-fc0b-4ae0-8693-6837deb41beb",
            "nameArabic": "حي المروج",
            "nameEnglish": "Al Muruj"
          }
        ]
      },
      {
        "id": "c5be9c5f-a00f-4b2d-be4e-19ece9a19ce6",
        "provinceId": "da4437f9-8272-4090-ba78-2725029a1492",
        "nameArabic": "صامطة",
        "nameEnglish": "Samtah",
        "districts": [
          {
            "id": "9ecf6b71-c783-41d9-b8d0-bc988cd44c01",
            "cityId": "c5be9c5f-a00f-4b2d-be4e-19ece9a19ce6",
            "nameArabic": "حي الخضراء",
            "nameEnglish": "Al Khadra"
          },
          {
            "id": "709e8446-e5f5-471f-9f8d-6f693f1a5519",
            "cityId": "c5be9c5f-a00f-4b2d-be4e-19ece9a19ce6",
            "nameArabic": "حي الشرق",
            "nameEnglish": "Ash Sharq"
          }
        ]
      }
    ]
  },
  {
    "id": "2853f664-4d6a-4f8b-b013-b640de83ed31",
    "nameArabic": "منطقة نجران",
    "nameEnglish": "Najran Province",
    "cities": [
      {
        "id": "e8c59ea0-47fd-47a3-af97-5788821c6354",
        "provinceId": "2853f664-4d6a-4f8b-b013-b640de83ed31",
        "nameArabic": "نجران",
        "nameEnglish": "Najran",
        "districts": [
          {
            "id": "9577f16a-8c92-45fd-bb35-54af66bf1e81",
            "cityId": "e8c59ea0-47fd-47a3-af97-5788821c6354",
            "nameArabic": "حي الفهد",
            "nameEnglish": "Al Fahad"
          },
          {
            "id": "34919a8b-562a-439d-ae06-9267450fe791",
            "cityId": "e8c59ea0-47fd-47a3-af97-5788821c6354",
            "nameArabic": "حي الخالدية",
            "nameEnglish": "Al Khalidiyah"
          },
          {
            "id": "f1a14376-fa8a-416d-b27d-7b83b74d9295",
            "cityId": "e8c59ea0-47fd-47a3-af97-5788821c6354",
            "nameArabic": "حي أبا السعود",
            "nameEnglish": "Aba As Suood"
          },
          {
            "id": "ba11ca4e-44ab-4513-a209-0ae0376c0d06",
            "cityId": "e8c59ea0-47fd-47a3-af97-5788821c6354",
            "nameArabic": "حي العريسة",
            "nameEnglish": "Al Areesah"
          },
          {
            "id": "e29a521b-d354-4c95-a445-349c75d79e55",
            "cityId": "e8c59ea0-47fd-47a3-af97-5788821c6354",
            "nameArabic": "حي الغويلا",
            "nameEnglish": "Al Ghuwayla"
          }
        ]
      },
      {
        "id": "213c0d68-4729-4e03-b3bd-25a9a17a6650",
        "provinceId": "2853f664-4d6a-4f8b-b013-b640de83ed31",
        "nameArabic": "شرورة",
        "nameEnglish": "Sharurah",
        "districts": [
          {
            "id": "cb918550-b4db-4cbb-b59e-da01369a5ecb",
            "cityId": "213c0d68-4729-4e03-b3bd-25a9a17a6650",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Ar Rawdah"
          },
          {
            "id": "2af7c8a9-ccbf-4816-a265-343da0832e0a",
            "cityId": "213c0d68-4729-4e03-b3bd-25a9a17a6650",
            "nameArabic": "حي الفيصلية",
            "nameEnglish": "Al Faisaliyah"
          }
        ]
      }
    ]
  },
  {
    "id": "aa448947-a3cc-422d-957f-aecd45f3b346",
    "nameArabic": "منطقة الباحة",
    "nameEnglish": "Al Bahah Province",
    "cities": [
      {
        "id": "07e7b455-36f4-4734-a52e-228ba69927ea",
        "provinceId": "aa448947-a3cc-422d-957f-aecd45f3b346",
        "nameArabic": "الباحة",
        "nameEnglish": "Al Bahah",
        "districts": [
          {
            "id": "57eec6d1-b6eb-4c7e-8335-78d86d3e8538",
            "cityId": "07e7b455-36f4-4734-a52e-228ba69927ea",
            "nameArabic": "حي الظفير",
            "nameEnglish": "Adh Dhafeer"
          },
          {
            "id": "2e8d5e13-b615-4ef5-ad2a-95a8cb7bf4ed",
            "cityId": "07e7b455-36f4-4734-a52e-228ba69927ea",
            "nameArabic": "حي رغدان",
            "nameEnglish": "Raghadan"
          },
          {
            "id": "2b00b061-9781-460f-a3d9-7779b9c73083",
            "cityId": "07e7b455-36f4-4734-a52e-228ba69927ea",
            "nameArabic": "حي الحاوية",
            "nameEnglish": "Al Hawiyah"
          },
          {
            "id": "33c1ed5e-f76e-4e0d-bde0-0ae4d1118b9c",
            "cityId": "07e7b455-36f4-4734-a52e-228ba69927ea",
            "nameArabic": "حي الزرقاء",
            "nameEnglish": "Az Zarqa"
          }
        ]
      },
      {
        "id": "f0b4d65a-f981-41b9-973e-fcaeaaaf6a00",
        "provinceId": "aa448947-a3cc-422d-957f-aecd45f3b346",
        "nameArabic": "بلجرشي",
        "nameEnglish": "Baljurashi",
        "districts": [
          {
            "id": "af9c1aa1-6fe4-48b6-ac61-2da0b2b8e2a6",
            "cityId": "f0b4d65a-f981-41b9-973e-fcaeaaaf6a00",
            "nameArabic": "حي الفيصلية",
            "nameEnglish": "Al Faisaliyah"
          },
          {
            "id": "f2105e6b-11f1-4ca6-ad9c-222fbae2f79d",
            "cityId": "f0b4d65a-f981-41b9-973e-fcaeaaaf6a00",
            "nameArabic": "حي الربوة",
            "nameEnglish": "Al Rabwah"
          }
        ]
      }
    ]
  },
  {
    "id": "61a46c46-d86b-435c-84eb-6d68469643cc",
    "nameArabic": "منطقة الجوف",
    "nameEnglish": "Al Jawf Province",
    "cities": [
      {
        "id": "2d65fc0a-a844-4181-9864-83389f620119",
        "provinceId": "61a46c46-d86b-435c-84eb-6d68469643cc",
        "nameArabic": "سكاكا",
        "nameEnglish": "Sakaka",
        "districts": [
          {
            "id": "f500d9ee-3e40-4214-a118-eadb8d2b2380",
            "cityId": "2d65fc0a-a844-4181-9864-83389f620119",
            "nameArabic": "حي العزيزية",
            "nameEnglish": "Al Aziziyah"
          },
          {
            "id": "ff8b809a-6112-4eb1-b902-2d390e57eb10",
            "cityId": "2d65fc0a-a844-4181-9864-83389f620119",
            "nameArabic": "حي الصالحية",
            "nameEnglish": "As Salihiyah"
          },
          {
            "id": "036ba293-94f2-498a-9938-8f11c4f4b265",
            "cityId": "2d65fc0a-a844-4181-9864-83389f620119",
            "nameArabic": "حي اللقائط",
            "nameEnglish": "Al Laqayit"
          },
          {
            "id": "558f8393-7269-43a4-a6ac-10f8317ce0be",
            "cityId": "2d65fc0a-a844-4181-9864-83389f620119",
            "nameArabic": "حي الربوة",
            "nameEnglish": "Al Rabwah"
          },
          {
            "id": "f89bf4ad-2527-42bb-bbcd-41d152b27779",
            "cityId": "2d65fc0a-a844-4181-9864-83389f620119",
            "nameArabic": "حي الشلهوب",
            "nameEnglish": "Ash Shalhoub"
          }
        ]
      },
      {
        "id": "fdec6c0d-ac97-4753-ab4d-499d6eaee1ad",
        "provinceId": "61a46c46-d86b-435c-84eb-6d68469643cc",
        "nameArabic": "القريات",
        "nameEnglish": "Al Qurayyat",
        "districts": [
          {
            "id": "90faf173-465a-4c0e-941a-f4846dfb2091",
            "cityId": "fdec6c0d-ac97-4753-ab4d-499d6eaee1ad",
            "nameArabic": "حي المطار",
            "nameEnglish": "Al Matar"
          },
          {
            "id": "523423da-cbef-4e70-a962-76d3e0c0944b",
            "cityId": "fdec6c0d-ac97-4753-ab4d-499d6eaee1ad",
            "nameArabic": "حي اليرموك",
            "nameEnglish": "Al Yarmuk"
          },
          {
            "id": "68063935-9db6-4334-94a4-fece4f0ba921",
            "cityId": "fdec6c0d-ac97-4753-ab4d-499d6eaee1ad",
            "nameArabic": "حي الفيصلية",
            "nameEnglish": "Al Faisaliyah"
          }
        ]
      },
      {
        "id": "429abba6-f67e-4970-a37e-c04427c75581",
        "provinceId": "61a46c46-d86b-435c-84eb-6d68469643cc",
        "nameArabic": "دومة الجندل",
        "nameEnglish": "Dumat Al Jandal",
        "districts": [
          {
            "id": "2cf3e43e-01ec-454f-9754-40e67029ae13",
            "cityId": "429abba6-f67e-4970-a37e-c04427c75581",
            "nameArabic": "حي الدلهمية",
            "nameEnglish": "Ad Dalhamiyah"
          },
          {
            "id": "b35f7c92-f294-44b5-b378-f55c275fecef",
            "cityId": "429abba6-f67e-4970-a37e-c04427c75581",
            "nameArabic": "حي الرويسات",
            "nameEnglish": "Ar Ruwaysat"
          }
        ]
      }
    ]
  },
  {
    "id": "8ffed339-7f63-4238-b7ee-9d921aa2f51d",
    "nameArabic": "منطقة الحدود الشمالية",
    "nameEnglish": "Northern Borders Province",
    "cities": [
      {
        "id": "a9c8c4e1-1558-42e7-8dca-0cdc75e15dd4",
        "provinceId": "8ffed339-7f63-4238-b7ee-9d921aa2f51d",
        "nameArabic": "عرعر",
        "nameEnglish": "Arar",
        "districts": [
          {
            "id": "470ed718-fa49-4016-aa65-1b4ba1feda84",
            "cityId": "a9c8c4e1-1558-42e7-8dca-0cdc75e15dd4",
            "nameArabic": "حي المحمدية",
            "nameEnglish": "Al Mohammedia"
          },
          {
            "id": "882fc559-9e2c-4902-86cd-6db39217e3db",
            "cityId": "a9c8c4e1-1558-42e7-8dca-0cdc75e15dd4",
            "nameArabic": "حي الصالحية",
            "nameEnglish": "As Salihiyah"
          },
          {
            "id": "a9844446-59ce-4301-9d7f-0f2dfd63248b",
            "cityId": "a9c8c4e1-1558-42e7-8dca-0cdc75e15dd4",
            "nameArabic": "حي المساعدية",
            "nameEnglish": "Al Musaidiyah"
          },
          {
            "id": "58aa2604-118a-4293-94cf-4b92019c1920",
            "cityId": "a9c8c4e1-1558-42e7-8dca-0cdc75e15dd4",
            "nameArabic": "حي المنصورية",
            "nameEnglish": "Al Mansouriyah"
          },
          {
            "id": "73369c73-f188-406a-b36b-07a8412d5ae1",
            "cityId": "a9c8c4e1-1558-42e7-8dca-0cdc75e15dd4",
            "nameArabic": "حي الفيصلية",
            "nameEnglish": "Al Faisaliyah"
          }
        ]
      },
      {
        "id": "5960149f-8fb0-44ae-beba-d4b45d601d95",
        "provinceId": "8ffed339-7f63-4238-b7ee-9d921aa2f51d",
        "nameArabic": "طريف",
        "nameEnglish": "Turaif",
        "districts": [
          {
            "id": "c388bb17-c734-41c8-8022-28c39686448a",
            "cityId": "5960149f-8fb0-44ae-beba-d4b45d601d95",
            "nameArabic": "حي العزيزية",
            "nameEnglish": "Al Aziziyah"
          },
          {
            "id": "99fc5c1b-e2b1-4bc5-816d-34c3134a0f09",
            "cityId": "5960149f-8fb0-44ae-beba-d4b45d601d95",
            "nameArabic": "حي الصفا",
            "nameEnglish": "Al Safa"
          },
          {
            "id": "dc6c8644-ae81-47e7-adec-baa9c65af09d",
            "cityId": "5960149f-8fb0-44ae-beba-d4b45d601d95",
            "nameArabic": "حي الورود",
            "nameEnglish": "Al Wurud"
          }
        ]
      },
      {
        "id": "a7b158a6-7321-428f-8153-4df0cadb9510",
        "provinceId": "8ffed339-7f63-4238-b7ee-9d921aa2f51d",
        "nameArabic": "رفحاء",
        "nameEnglish": "Rafha",
        "districts": [
          {
            "id": "3730fc1e-a5f9-44c3-9b5d-8c9071f5e59d",
            "cityId": "a7b158a6-7321-428f-8153-4df0cadb9510",
            "nameArabic": "حي اليرموك",
            "nameEnglish": "Al Yarmuk"
          },
          {
            "id": "ffaecce4-47fa-4167-93b4-019285b81fa6",
            "cityId": "a7b158a6-7321-428f-8153-4df0cadb9510",
            "nameArabic": "حي الروضة",
            "nameEnglish": "Ar Rawdah"
          }
        ]
      }
    ]
  }
];

// Helper to map backend property entity to frontend Property interface
function mapBackendProperty(item: any): Property {
  // Extract images array
  let images: string[] = [];
  if (Array.isArray(item.images) && item.images.length > 0) {
    images = item.images.map((img: any) => (typeof img === "string" ? img : img.url)).filter(Boolean);
  }
  if (images.length === 0) {
    images = ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85"];
  }

  // Location text
  const city = item.cityRel?.nameArabic || item.city || "مدينة الرياض";
  const district = item.districtRel?.nameArabic || item.areaName || "حي النرجس";
  const country = item.country || "المملكة العربية السعودية";
  const streetAddress = item.streetAddress || item.locationDescription || item.location?.streetAddress || "";
  const latitude = item.latitude !== undefined && item.latitude !== null ? Number(item.latitude) : item.location?.latitude;
  const longitude = item.longitude !== undefined && item.longitude !== null ? Number(item.longitude) : item.location?.longitude;

  // Category from DB (RESIDENTIAL, COMMERCIAL, AGRICULTURAL, MIXED_USE)
  const rawCategory = (item.category || "").toUpperCase();
  let category: PropertyCategory = "RESIDENTIAL";
  if (["RESIDENTIAL", "COMMERCIAL", "AGRICULTURAL", "MIXED_USE"].includes(rawCategory)) {
    category = rawCategory as PropertyCategory;
  } else if (rawCategory.includes("MIXED") || rawCategory.includes("مختلط")) {
    category = "MIXED_USE";
  } else if (rawCategory.includes("COMMERCIAL") || rawCategory.includes("تجاري")) {
    category = "COMMERCIAL";
  } else if (rawCategory.includes("LAND") || rawCategory.includes("AGRICULTURAL") || rawCategory.includes("أراضي") || rawCategory.includes("زراعي")) {
    category = "AGRICULTURAL";
  }

  // Property Type
  let type: PropertyType = (item.type || "").toUpperCase();
  if (!type) {
    if (category === "COMMERCIAL") type = "OFFICE";
    else if (category === "MIXED_USE") type = "MIXED_BUILDING";
    else if (category === "AGRICULTURAL") type = "LAND";
    else type = "APARTMENT";
  }

  const purpose: PropertyPurpose = (item.purpose || "SALE").toUpperCase() === "RENT" ? "RENT" : "SALE";

  const shortDescription = item.shortDescription || item.description || "";
  const fullDescription = item.fullDescription || item.description || item.shortDescription || "";
  // Short description as default description for preview cards
  const description = shortDescription || fullDescription || "عقار فاخر موثق عبر منصة إشراقة المستقبل للتسويق العقاري.";

  return {
    id: item.id || `prop-${Date.now()}`,
    code: item.code || `ESH-${(item.id || "0000").slice(0, 4).toUpperCase()}`,
    title: item.title || "عقار فاخر مميز",
    titleEn: item.nameEnglish || item.titleEn,
    description,
    shortDescription,
    fullDescription,
    descriptionEn: item.descriptionEn,
    price: Number(item.price) || 2500000,
    originalPrice: item.originalPrice ? Number(item.originalPrice) : undefined,
    discountPercentage:
      item.discountPercentage !== undefined && item.discountPercentage !== null
        ? Number(item.discountPercentage)
        : item.originalPrice && Number(item.originalPrice) > Number(item.price)
        ? Math.round(((Number(item.originalPrice) - Number(item.price)) / Number(item.originalPrice)) * 100)
        : undefined,
    currency: item.currency || "ر.س",
    category,
    type,
    purpose,
    country,
    city,
    district,
    streetAddress,
    locationDescription: streetAddress,
    latitude,
    longitude,
    googleMapsUrl: (item.googleMapsUrl || item.locationMapUrl || "").trim(),
    area: Number(item.area) || 0,
    areaUnit: item.areaUnit || "م²",
    bedrooms:
      item.residentialBedrooms !== undefined && item.residentialBedrooms !== null
        ? Number(item.residentialBedrooms)
        : item.bedrooms !== undefined && item.bedrooms !== null
        ? Number(item.bedrooms)
        : category === "RESIDENTIAL"
        ? 3
        : undefined,
    bathrooms:
      item.residentialBathrooms !== undefined && item.residentialBathrooms !== null
        ? Number(item.residentialBathrooms)
        : item.bathrooms !== undefined && item.bathrooms !== null
        ? Number(item.bathrooms)
        : category === "RESIDENTIAL"
        ? 2
        : undefined,
    livingRooms:
      item.residentialLivingRooms !== undefined && item.residentialLivingRooms !== null
        ? Number(item.residentialLivingRooms)
        : item.livingRooms !== undefined && item.livingRooms !== null
        ? Number(item.livingRooms)
        : undefined,
    totalFloors:
      item.residentialTotalFloors !== undefined && item.residentialTotalFloors !== null
        ? Number(item.residentialTotalFloors)
        : item.totalFloors !== undefined && item.totalFloors !== null
        ? Number(item.totalFloors)
        : undefined,
    yearBuilt: item.yearBuilt || 2025,
    featured: Boolean(item.featured),
    status: item.status || "PUBLISHED",
    images,
    amenities: Array.isArray(item.amenities) && item.amenities.length > 0
      ? item.amenities
      : ["موقف خاص", "مصعد راكب", "سمارت هوم", "تكييف مركزي"],
    mortgageEligible: item.mortgageEligible !== false,
    hasElectronicDeed: item.hasElectronicDeed !== false,
    finishingType: item.finishingType || "تشطيب فاخر ديلوكس",
    parkingSpaces:
      item.parkingSpaces !== undefined && item.parkingSpaces !== null
        ? Number(item.parkingSpaces)
        : undefined,
    landClassification: item.landClassification || undefined,
    waterAvailability:
      item.waterAvailability !== undefined && item.waterAvailability !== null
        ? Boolean(item.waterAvailability)
        : undefined,
    commercialCategory: item.commercialCategory || undefined,
    commercialSuitableActivity: item.commercialSuitableActivity || undefined,
    virtualTourUrl: item.virtualTourUrl,
    licenseNumber: item.licenseNumber || undefined,
    // SEO & Meta
    seoTitle: item.seoTitle || undefined,
    metaDescription: item.metaDescription || undefined,
    slug: item.slug || undefined,
    createdAt: item.createdAt || undefined,
    updatedAt: item.updatedAt || undefined,
  };
}

export const ApiService = {
  /**
   * Fetch live dynamic hierarchy of Provinces -> Cities -> Districts
   */
  async getLocationsHierarchy(): Promise<ProvinceItem[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/locations/public`, {
        next: { revalidate: 60 },
      });
      if (!res.ok) throw new Error("Locations fetch failed");
      const json = await res.json();
      const list = json?.data || json;
      if (Array.isArray(list) && list.length > 0) {
        return list;
      }
      return FALLBACK_LOCATIONS;
    } catch {
      return FALLBACK_LOCATIONS;
    }
  },

  /**
   * Fetch strictly live properties from the backend database (no static fallback)
   */
  async getProperties(query?: {
    search?: string;
    category?: string;
    type?: string;
    purpose?: string;
    status?: string;
    cityId?: string;
    districtId?: string;
    minPrice?: number;
    maxPrice?: number;
    hasDiscount?: boolean;
  }): Promise<Property[]> {
    try {
      const params = new URLSearchParams();
      params.append("limit", "100");
      if (query?.search?.trim()) params.append("search", query.search.trim());
      if (query?.category && query.category !== "ALL") params.append("category", query.category);
      if (query?.type && query.type !== "ALL") params.append("type", query.type);
      if (query?.purpose && query.purpose !== "ALL") params.append("purpose", query.purpose);
      if (query?.status && query.status !== "ALL") params.append("status", query.status);
      if (query?.cityId && query.cityId !== "ALL") params.append("cityId", query.cityId);
      if (query?.districtId && query.districtId !== "ALL") params.append("districtId", query.districtId);
      if (query?.minPrice !== undefined) params.append("minPrice", String(query.minPrice));
      if (query?.maxPrice !== undefined) params.append("maxPrice", String(query.maxPrice));
      if (query?.hasDiscount) params.append("hasDiscount", "true");

      const res = await fetch(`${API_BASE_URL}/properties/public?${params.toString()}`, {
        cache: "no-store",
      });

      if (res.ok) {
        const json = await res.json();
        const rawItems = json?.data?.items || json?.items || (Array.isArray(json) ? json : null);
        if (rawItems && Array.isArray(rawItems)) {
          return rawItems.map(mapBackendProperty);
        }
      }
    } catch (err) {
      console.warn("Failed to fetch from backend properties API:", err);
    }

    return [];
  },

  /**
   * Get single property strictly from backend database by ID or Slug
   */
  async getPropertyById(idOrSlug: string): Promise<Property | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/properties/public/${idOrSlug}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        const item = json?.data || json;
        if (item && item.id) {
          return mapBackendProperty(item);
        }
      }
    } catch (err) {
      console.warn("Failed to fetch property by id from backend API:", err);
    }

    return null;
  },

  /**
   * Book viewing appointment
   */
  async bookViewing(data: {
    propertyId: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    requestedDate: string;
    requestedTime: string;
    notes?: string;
  }) {
    try {
      const res = await fetch(`${API_BASE_URL}/appointments/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const json = await res.json();
        return json?.data || json;
      }
    } catch {
      // offline fallback
    }
    return {
      id: `APP-${Date.now().toString().slice(-6)}`,
      status: "PENDING_CONFIRMATION",
      message: "تم تسجيل موعد المعاينة بنجاح.",
    };
  },

  /**
   * Fetch live bookings for a client by email or phone
   */
  async getClientBookings(email?: string, phone?: string): Promise<ClientBooking[]> {
    if (!email && !phone) return [];
    try {
      const params = new URLSearchParams();
      if (email) params.append("email", email);
      if (phone) params.append("phone", phone);

      const res = await fetch(`${API_BASE_URL}/appointments/client?${params.toString()}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        const items = json?.data || json;
        if (Array.isArray(items)) {
          return items.map((item: any) => ({
            id: item.id,
            propertyId: item.propertyId,
            propertyCode: item.propertyCode || `ESH-${(item.propertyId || "").slice(0, 4).toUpperCase()}`,
            propertyTitle: item.propertyTitle || "عقار إشراقة",
            propertyImage: item.propertyImage || "",
            propertyCity: item.propertyLocation?.split(" - ")[0] || "",
            propertyDistrict: item.propertyLocation?.split(" - ")[1] || "",
            propertyPrice: Number(item.propertyPrice) || 0,
            date: item.requestedDate,
            time: item.requestedTime,
            customerName: item.customerName,
            customerPhone: item.customerPhone,
            customerEmail: item.customerEmail,
            notes: item.notes || "",
            status: item.status,
            createdAt: item.createdAt,
          }));
        }
      }
    } catch (err) {
      console.warn("Failed to fetch client bookings from API:", err);
    }
    return [];
  },

  /**
   * Cancel client viewing appointment on the backend
   */
  async cancelClientBooking(id: string, email?: string): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE_URL}/appointments/client/${id}/cancel`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  /**
   * Fetch live website configuration from backend CMS (Hero, Pillars, Contact, Social, SEO)
   */
  async getWebsiteConfig() {
    try {
      const res = await fetch(`${API_BASE_URL}/cms/public/bootstrap`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        return json?.data || json;
      }
    } catch (err) {
      console.warn("Failed to fetch website config from CMS API:", err);
    }
    return null;
  },

  /**
   * Fetch live published FAQs from backend CMS
   */
  async getFaqs(): Promise<any[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/cms/public/faqs`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        const data = json?.data || json;
        if (Array.isArray(data)) return data;
      }
    } catch (err) {
      console.warn("Failed to fetch FAQs from CMS API:", err);
    }
    return [];
  },

  /**
   * Fetch a public CMS page content by slug (e.g. 'privacy-policy' or 'terms-conditions')
   */
  async getPublicPage(slug: string): Promise<{
    id?: string;
    slug?: string;
    title?: string;
    content?: string;
    metaTitle?: string;
    metaDescription?: string;
    updatedAt?: string;
  } | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/cms/public/pages/${slug}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        return json?.data || json;
      }
    } catch (err) {
      console.warn(`Failed to fetch public page (${slug}) from CMS API:`, err);
    }
    return null;
  },
  /**
   * Submit a customer message / inquiry from the website
   */
  async submitInquiry(data: {
    name: string;
    email?: string;
    phone?: string;
    subject: string;
    message: string;
    propertyId?: string;
    type?: string;
  }): Promise<{ success: boolean; data?: any; message?: string }> {
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: data.name.trim(),
          senderEmail: data.email?.trim() || undefined,
          senderPhone: data.phone?.trim() || "لم يحدد بعد",
          subject: data.subject.trim(),
          message: data.message.trim(),
          relatedPropertyId: data.propertyId || undefined,
          type: data.type || "GENERAL_CONTACT",
        }),
      });

      if (res.ok) {
        const json = await res.json();
        return { success: true, data: json?.data || json };
      }
      const errJson = await res.json().catch(() => null);
      return { success: false, message: errJson?.message || "تعذر إرسال الرسالة." };
    } catch {
      return { success: false, message: "فشل الاتصال بالخادم. يرجى المحاولة لاحقاً." };
    }
  },

  /**
   * Fetch customer inquiries and admin replies by email or phone
   */
  async getClientInquiries(email?: string, phone?: string): Promise<ClientInquiry[]> {
    if (!email && !phone) return [];
    try {
      const params = new URLSearchParams();
      if (email) params.append("email", email.trim().toLowerCase());
      if (phone) params.append("phone", phone.trim());

      const res = await fetch(`${API_BASE_URL}/inquiries/client?${params.toString()}`, {
        cache: "no-store",
      });

      if (res.ok) {
        const json = await res.json();
        const items = json?.data || json;
        if (Array.isArray(items)) {
          return items.map((inq: any) => ({
            id: inq.id,
            senderName: inq.senderName,
            senderPhone: inq.senderPhone,
            senderEmail: inq.senderEmail,
            type: inq.type,
            relatedPropertyId: inq.relatedPropertyId,
            relatedPropertyTitle: inq.relatedPropertyTitle,
            relatedPropertyCode: inq.relatedPropertyCode,
            subject: inq.subject,
            message: inq.message,
            status: inq.status,
            assignedEmployeeName: inq.assignedEmployeeName,
            replyNotes: inq.replyNotes,
            submittedAt: inq.submittedAt,
            repliedAt: inq.repliedAt,
          }));
        }
      }
    } catch (err) {
      console.warn("Failed to fetch client inquiries from API:", err);
    }
    return [];
  },

  /**
   * Sync or register a client in backend CRM
   */
  async syncClientProfile(data: {
    email: string;
    name?: string;
    phone?: string;
    interestedPropertyId?: string;
    notes?: string;
  }) {
    try {
      const res = await fetch(`${API_BASE_URL}/clients/public/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const json = await res.json();
        return json?.data || json;
      }
    } catch (err) {
      console.warn("Failed to sync client profile to CRM API:", err);
    }
    return null;
  },

  // ==========================================
  // CUSTOMER AUTHENTICATION (WEBSITE CLIENTS)
  // ==========================================

  async registerCustomer(data: {
    firstName: string;
    lastName: string;
    email: string;
    region: string;
    phone: string;
    password: string;
    confirmPassword: string;
  }) {
    const res = await fetch(`${API_BASE_URL}/clients/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(
        json?.message ||
          (Array.isArray(json?.message) ? json.message.join(", ") : "فشل إنشاء الحساب"),
      );
    }
    return json?.data !== undefined ? json.data : json;
  },

  async loginCustomer(identifier: string, password: string) {
    const res = await fetch(`${API_BASE_URL}/clients/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password }),
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(
        json?.message ||
          (Array.isArray(json?.message) ? json.message.join(", ") : "فشل تسجيل الدخول"),
      );
    }
    return json?.data !== undefined ? json.data : json;
  },

  async requestPasswordRecovery(identifier: string) {
    const res = await fetch(`${API_BASE_URL}/clients/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier }),
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(
        json?.message ||
          (Array.isArray(json?.message)
            ? json.message.join(", ")
            : "فشل تقديم طلب استعادة كلمة المرور"),
      );
    }
    return json?.data !== undefined ? json.data : json;
  },

  async verifyResetToken(token: string) {
    const res = await fetch(
      `${API_BASE_URL}/clients/auth/verify-reset-token?token=${encodeURIComponent(token)}`,
      {
        cache: "no-store",
      },
    );
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json?.message || "رابط استعادة كلمة المرور غير صالح أو منتهي");
    }
    return json?.data !== undefined ? json.data : json;
  },

  async resetPassword(token: string, password: string, confirmPassword: string) {
    const res = await fetch(`${API_BASE_URL}/clients/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password, confirmPassword }),
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(
        json?.message ||
          (Array.isArray(json?.message)
            ? json.message.join(", ")
            : "فشل تعيين كلمة المرور الجديدة"),
      );
    }
    return json?.data !== undefined ? json.data : json;
  },

  async recordMapInteraction(propertyId: string, clientId?: string, token?: string) {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      const res = await fetch(`${API_BASE_URL}/map-interactions`, {
        method: "POST",
        headers,
        body: JSON.stringify({ propertyId, clientId }),
      });
      return await res.json();
    } catch (err) {
      console.warn("Failed to record map interaction:", err);
      return null;
    }
  },
};

export const apiService = ApiService;
export default ApiService;

