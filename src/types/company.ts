export type Currency = "INR" | "USD" | "EUR" | "GBP";

export interface Company {
  rank: number;
  name: string;
  symbol: string;
  slug: string;
  marketCap: string;       // e.g. "423.918 T"
  marketCapNum: number;   // for sorting (trillions)
  price: string;
  priceNum: number;
  todayPercent: string;
  todayPercentNum: number;
  price30dPercent: string;
  country: string;
  countryCode: string;
  logo?: string;
  category?: string;
  // Detail page fields
  earnings?: string;
  revenue?: string;
  employees?: string;
  peRatio?: string;
  dividendPercent?: string;
  operatingMargin?: string;
  description?: string;
}

export type SortField =
  | "rank"
  | "marketCap"
  | "name"
  | "price"
  | "todayPercent"
  | "price30dPercent"
  | "country"
  | "earnings"
  | "revenue"
  | "employees"
  | "peRatio"
  | "dividendPercent"
  | "operatingMargin";

export type SortOrder = "asc" | "desc";

export interface FilterState {
  search: string;
  country: string;
  category: string;
  sortBy: SortField;
  sortOrder: SortOrder;
}
