import seedData from "@/data/shinec-seed.json";

export interface SeedStat {
  id: string;
  value: number;
  decimals: number;
  prefix: string;
  suffix: string;
  label: string;
  detail: string;
  icon: string;
}

export interface InfraItem {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  badge: string;
  icon: string;
  accent: string;
  image: string;
  summary: string;
  specs: { label: string; value: string }[];
  highlights: string[];
}

export type PropertyCategoryId =
  | "all"
  | "industrial_land"
  | "ready_factory"
  | "service_land"
  | "office"
  | "commercial";

export interface PropertyListing {
  id: number;
  code: string;
  slug: string;
  name: string;
  category: Exclude<PropertyCategoryId, "all">;
  categoryLabel: string;
  area: string;
  lotSize: string;
  status: string;
  priceNote: string;
  image: string;
  summary: string;
  features: string[];
}

export interface ServiceItem {
  name: string;
  slug: string;
  summary: string | null;
  status: string;
}

export interface LandPlotItem {
  id: number;
  name: string;
  area: string | null;
  purpose: string | null;
  status: string;
}

export interface EsgMetricItem {
  id: number;
  name: string;
  pillar: string;
  target: string | null;
  actual: string | null;
  reportingPeriod: string | null;
  source: string | null;
}

export interface PostItem {
  title: string;
  slug: string;
  summary: string;
  category: string;
  publishedAt: string;
}

export interface PageResult<T> {
  items: T[];
  total: number;
  pageSize: number;
  source: "api" | "seed";
}

export const shinecSeed = seedData;

export async function fetchServicesWithFallback(
  page = 1,
  signal?: AbortSignal
): Promise<PageResult<ServiceItem>> {
  try {
    const res = await fetch(`/api/v1/services?page=${page}`, {
      cache: "no-store",
      signal,
    });
    if (!res.ok) throw new Error("API unavailable");
    const json = (await res.json()) as {
      items: ServiceItem[];
      total: number;
      pageSize: number;
    };
    if (json.items.length === 0 && page === 1) throw new Error("Empty API");
    return { ...json, source: "api" };
  } catch (err) {
    if (signal?.aborted) throw err;
    const all = seedData.services as ServiceItem[];
    return {
      items: all,
      total: all.length,
      pageSize: 25,
      source: "seed",
    };
  }
}

export async function fetchLandPlotsWithFallback(
  page = 1,
  signal?: AbortSignal
): Promise<PageResult<LandPlotItem>> {
  try {
    const res = await fetch(`/api/v1/land-plots?page=${page}`, {
      cache: "no-store",
      signal,
    });
    if (!res.ok) throw new Error("API unavailable");
    const json = (await res.json()) as {
      items: LandPlotItem[];
      total: number;
      pageSize: number;
    };
    if (json.items.length === 0 && page === 1) throw new Error("Empty API");
    return { ...json, source: "api" };
  } catch (err) {
    if (signal?.aborted) throw err;
    const all = seedData.landPlots as LandPlotItem[];
    return {
      items: all,
      total: all.length,
      pageSize: 25,
      source: "seed",
    };
  }
}

export async function fetchEsgMetricsWithFallback(
  page = 1,
  signal?: AbortSignal
): Promise<PageResult<EsgMetricItem>> {
  try {
    const res = await fetch(`/api/v1/esg-metrics?page=${page}`, {
      cache: "no-store",
      signal,
    });
    if (!res.ok) throw new Error("API unavailable");
    const json = (await res.json()) as {
      items: EsgMetricItem[];
      total: number;
      pageSize: number;
    };
    if (json.items.length === 0 && page === 1) throw new Error("Empty API");
    return { ...json, source: "api" };
  } catch (err) {
    if (signal?.aborted) throw err;
    const all = seedData.esgMetrics as EsgMetricItem[];
    return {
      items: all,
      total: all.length,
      pageSize: 25,
      source: "seed",
    };
  }
}

export async function fetchPostsWithFallback(
  page = 1,
  category = "",
  search = "",
  signal?: AbortSignal
): Promise<PageResult<PostItem>> {
  try {
    const params = new URLSearchParams({
      page: String(page),
      category,
      search,
    });
    const res = await fetch(`/api/v1/posts?${params}`, {
      cache: "no-store",
      signal,
    });
    if (!res.ok) throw new Error("API unavailable");
    const json = (await res.json()) as {
      items: PostItem[];
      total: number;
      pageSize: number;
    };
    if (json.items.length === 0 && page === 1 && !category && !search) {
      throw new Error("Empty API");
    }
    return { ...json, source: "api" };
  } catch (err) {
    if (signal?.aborted) throw err;
    const needle = search.trim().toLowerCase();
    const filtered = (seedData.posts as PostItem[]).filter((post) => {
      const catOk = !category || post.category === category;
      const searchOk =
        !needle ||
        post.title.toLowerCase().includes(needle) ||
        post.summary.toLowerCase().includes(needle);
      return catOk && searchOk;
    });
    return {
      items: filtered,
      total: filtered.length,
      pageSize: 10,
      source: "seed",
    };
  }
}
